import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";

/**
 * POST /api/salons/contact — le salon renseigne son e-mail de contact
 * (rappels de configuration, facturation). Stocké dans `salons/{id}/private/
 * data` : jamais lisible par les clients. Un e-mail vide le supprime.
 */
const Body = z.object({
  salonId: z.string().min(1).max(128),
  email: z.union([z.literal(""), z.string().trim().toLowerCase().email().max(120)]),
});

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
  if (!parsed.success) return json(origin, { error: "invalid_email" }, 400);
  const { salonId, email } = parsed.data;

  try {
    await consumeLimit(`salonmail:${auth.uid}`, 20, 60 * 60 * 1000);
    const ref = adminDb.collection("salons").doc(salonId);
    const snap = await ref.get();
    if (!snap.exists) return json(origin, { error: "not_found" }, 404);
    const s = snap.data() ?? {};
    const kiosks = Array.isArray(s.kioskUserIds) ? s.kioskUserIds : [];
    if (!kiosks.includes(auth.uid) && s.ownerId !== auth.uid) {
      return json(origin, { error: "forbidden" }, 403);
    }
    await ref
      .collection("private")
      .doc("data")
      .set({ contactEmail: email, updatedAt: Date.now() }, { merge: true });
    return json(origin, { ok: true });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("salons/contact", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
