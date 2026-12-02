import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { cardId } from "@/lib/loyalty";

/**
 * POST /api/customers/choose-salon — un client choisit un salon depuis la
 * carte du site.
 *  - client sans salon : le salon devient son salon de rattachement ;
 *  - sinon : le salon est ajouté à « Mes salons » (carte à zéro). Les points
 *    des autres salons ne bougent pas.
 * Idempotent : refaire le choix ne change rien.
 */
const Body = z.object({ salonId: z.string().min(1).max(128) });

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
  const { salonId } = parsed.data;

  try {
    await consumeLimit(`choosesalon:${auth.uid}`, 30, 60 * 60 * 1000);

    const result = await adminDb.runTransaction(async (tx) => {
      const customerRef = adminDb.collection("customers").doc(auth.uid);
      const salonRef = adminDb.collection("salons").doc(salonId);
      const ref = adminDb.collection("loyaltyCards").doc(cardId(auth.uid, salonId));
      const [cSnap, sSnap, cardSnap] = await Promise.all([
        tx.get(customerRef),
        tx.get(salonRef),
        tx.get(ref),
      ]);
      if (!cSnap.exists) throw new Error("no_customer");
      if (!sSnap.exists || sSnap.data()?.disabledAt) throw new Error("salon_not_found");
      const customer = cSnap.data() ?? {};
      const salon = sSnap.data() ?? {};
      const now = Date.now();

      const attach = !customer.salonId;
      if (attach) {
        tx.update(customerRef, {
          salonId,
          attachedAt: now,
          currentCount: 0,
          totalCuts: 0,
          totalRewards: 0,
        });
      }
      if (!cardSnap.exists) {
        tx.set(ref, {
          id: ref.id,
          customerId: auth.uid,
          salonId,
          salonName: String(salon.name ?? ""),
          threshold:
            (salon.effectiveRewardThreshold as number | undefined) ??
            (salon.rewardThreshold as number | undefined) ??
            4,
          currentCount: 0,
          totalCuts: 0,
          totalRewards: 0,
          lastVisitAt: 0,
          createdAt: now,
          customerName: String(customer.name ?? ""),
          customerPhone: String(customer.phone ?? ""),
          customerPhoto: String(customer.photo ?? ""),
          vip: false,
          notes: "",
        });
      }
      return { ok: true, attached: attach, salonName: String(salon.name ?? "") };
    });

    return json(origin, result);
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    const msg = e instanceof Error ? e.message : "";
    if (msg === "no_customer") return json(origin, { error: msg }, 404);
    if (msg === "salon_not_found") return json(origin, { error: msg }, 404);
    logServerError("customers/choose-salon", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
