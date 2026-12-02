import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";

/**
 * POST /api/customers/marketing — préférences d'offres du client.
 *  - emailOptIn : accepte les offres par e-mail (consentement explicite,
 *    refusé par défaut). La date du consentement est conservée.
 *  - pushOptOut : refuse les offres par notification (acceptées par défaut,
 *    en plus de l'autorisation du téléphone).
 * Stocké dans `customers/{id}/private/marketing` : un salon ne peut pas
 * modifier le consentement d'un client.
 */
const Body = z
  .object({ emailOptIn: z.boolean().optional(), pushOptOut: z.boolean().optional() })
  .refine((b) => b.emailOptIn !== undefined || b.pushOptOut !== undefined);

export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const auth = await requireUid(req, origin);
  if ("res" in auth) return auth.res;
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json(origin, { error: "invalid_json" }, 400);
  }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json(origin, { error: "invalid_payload" }, 400);
  const b = parsed.data;
  try {
    await consumeLimit(`marketing:${auth.uid}`, 30, 60 * 60 * 1000);
    const now = Date.now();
    const patch: Record<string, unknown> = { updatedAt: now };
    if (b.emailOptIn !== undefined) {
      patch.emailOptIn = b.emailOptIn;
      if (b.emailOptIn) {
        patch.emailConsentAt = now;
        patch.emailConsentSource = "app";
      } else {
        patch.emailOptOutAt = now;
      }
    }
    if (b.pushOptOut !== undefined) patch.pushOptOut = b.pushOptOut;
    await adminDb
      .collection("customers")
      .doc(auth.uid)
      .collection("private")
      .doc("marketing")
      .set(patch, { merge: true });
    return json(origin, { ok: true });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("customers/marketing", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
