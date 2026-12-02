import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { cardId, resolveCardSalonId, subscriptionApplies } from "@/lib/loyalty";

/**
 * POST /api/customers/lookup — un kiosque lit la fiche d'un client qu'il
 * vient de scanner, quand ce client n'est encore rattaché à AUCUN salon.
 *
 * Pourquoi : les règles Firestore ne laissent un kiosque lire que les clients
 * rattachés à son salon. Or un client peut maintenant se faire coiffer dans
 * n'importe quel salon (une carte de fidélité par salon, voir lib/loyalty.ts) :
 * un nouveau client (salonId vide) ou venu d'un autre salon n'est donc pas
 * lisible directement au scan.
 *
 * La réponse décrit le client VU PAR CE SALON : `salonId` = le salon qui
 * scanne, compteurs = ceux de sa carte dans ce salon (0 s'il n'en a pas
 * encore). Aucune donnée d'un autre salon (vip, notes) n'est divulguée.
 *
 * Sécurité : Bearer = kiosque appairé au salon demandé ; champs limités au
 * nécessaire (pas d'email) ; 120 lectures / 10 min / kiosque.
 */
const Body = z.object({
  customerId: z.string().min(1).max(128),
  salonId: z.string().min(1).max(128),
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
  if (!parsed.success) return json(origin, { error: "invalid_payload" }, 400);
  const { customerId, salonId } = parsed.data;

  try {
    await consumeLimit(`customer-lookup:${auth.uid}`, 120, 10 * 60 * 1000);

    const salonSnap = await adminDb.collection("salons").doc(salonId).get();
    const kiosks = Array.isArray(salonSnap.data()?.kioskUserIds)
      ? (salonSnap.data()!.kioskUserIds as string[])
      : [];
    if (!salonSnap.exists || !kiosks.includes(auth.uid)) {
      return json(origin, { error: "forbidden" }, 403);
    }
    if (Number(salonSnap.data()?.disabledAt ?? 0) > 0) {
      return json(origin, { error: "salon_disabled" }, 403);
    }

    const snap = await adminDb.collection("customers").doc(customerId).get();
    if (!snap.exists) return json(origin, { error: "customer_not_found" }, 404);
    const c = snap.data() ?? {};

    const home = typeof c.salonId === "string" ? c.salonId : "";
    const scanData = salonSnap.data() ?? {};

    // Carte qui compte pour ce salon (la carte de rattachement en fidélité
    // partagée de chaîne), sinon repli sur les compteurs historiques du client.
    let homeOwnerId: string | undefined;
    if (home && home !== salonId) {
      const homeSnap = await adminDb.collection("salons").doc(home).get();
      homeOwnerId = homeSnap.data()?.ownerId as string | undefined;
    }
    const { cardSalonId, chainShared } = resolveCardSalonId({
      scanSalonId: salonId,
      customerSalonId: home,
      scanSalonOwnerId: scanData.ownerId as string | undefined,
      scanSalonShared: !!scanData.loyaltySharedWithOwner,
      homeSalonOwnerId: homeOwnerId,
    });
    const cardSnap = await adminDb
      .collection("loyaltyCards")
      .doc(cardId(customerId, cardSalonId))
      .get();
    const card = cardSnap.exists ? (cardSnap.data() ?? {}) : null;
    // Sans carte : si c'est le salon de rattachement, ce sont les compteurs
    // du client (reprise des données d'avant) ; sinon un nouveau départ.
    const legacy = !card && home === cardSalonId;
    const src = card ?? (legacy ? c : {});
    const isHome = home === salonId;

    return json(origin, {
      ok: true,
      customer: {
        id: snap.id,
        salonId,
        name: c.name ?? "",
        lastName: c.lastName ?? "",
        phone: c.phone ?? "",
        photo: c.photo ?? "",
        currentCount: Number(src.currentCount ?? 0),
        totalCuts: Number(src.totalCuts ?? 0),
        totalRewards: Number(src.totalRewards ?? 0),
        vip: (card ? card.vip : isHome ? c.vip : false) === true,
        createdAt: Number(c.createdAt ?? 0),
        lastVisitAt: Number(card?.lastVisitAt ?? (isHome ? c.lastVisitAt : 0) ?? 0),
        // L'abonnement n'est montré que s'il vaut dans CE salon.
        subscriptionExpiresAt: subscriptionApplies({
          expiresAt: Number(c.subscriptionExpiresAt ?? 0),
          now: Date.now(),
          subscriptionSalonId: typeof c.subscriptionSalonId === "string" ? c.subscriptionSalonId : undefined,
          customerSalonId: home || salonId,
          scanSalonId: salonId,
          chainShared,
        })
          ? Number(c.subscriptionExpiresAt)
          : 0,
      },
    });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("customers/lookup", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
