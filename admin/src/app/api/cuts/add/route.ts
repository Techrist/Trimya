import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminAuth, adminDb } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { logServerError } from "@/lib/api-errors";
import { handleOptions, withCors } from "@/lib/cors";
import { sendToTokenSafe } from "@/lib/notify";
import { applyScan, cardId, resolveCardSalonId, subscriptionApplies } from "@/lib/loyalty";

/**
 * POST /api/cuts/add
 *
 * Remplace la Cloud Function `addCutSecure` (plan Blaze non activé). Est
 * appelée par les kiosques après un scan QR pour enregistrer une coupe.
 *
 * Sécurité :
 *  - Bearer Firebase ID token obligatoire (le kiosque est authentifié anonyme)
 *  - Le UID doit être présent dans `salons.{salonId}.kioskUserIds`
 *  - Transaction atomique : verrouille customer + crée cut
 *  - Un client peut se faire coiffer dans N'IMPORTE QUEL salon : chaque salon
 *    tient sa propre carte de fidélité (`loyaltyCards`, voir lib/loyalty.ts).
 *    Plus de « migration » : les points d'un salon ne sont jamais effacés.
 *    Fidélité partagée de chaîne : la carte du salon de rattachement.
 *  - Rate-limit léger par salon (60 coupes/min) pour contenir un abus
 */

const Body = z.object({
  customerId: z.string().min(1).max(128),
  salonId: z.string().min(1).max(128),
  barberId: z.string().min(1).max(128).optional(),
  barberName: z.string().min(1).max(200).optional(),
  price: z.number().finite().min(0).max(1_000_000).optional(),
});

const DAY_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 60;

export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");

  // ─── 1) Auth ────────────────────────────────────────────────
  const authHeader = req.headers.get("authorization") ?? "";
  const match = authHeader.match(/^Bearer (.+)$/);
  if (!match) {
    return withCors(
      NextResponse.json({ error: "missing_bearer_token" }, { status: 401 }),
      origin,
    );
  }
  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(match[1]!);
  } catch {
    return withCors(
      NextResponse.json({ error: "invalid_token" }, { status: 401 }),
      origin,
    );
  }
  const kioskUid = decoded.uid;

  // ─── 2) Parse body ──────────────────────────────────────────
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return withCors(
      NextResponse.json({ error: "invalid_json" }, { status: 400 }),
      origin,
    );
  }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) {
    return withCors(
      NextResponse.json({ error: "invalid_payload" }, { status: 400 }),
      origin,
    );
  }
  const { customerId, salonId, barberId, barberName, price } = parsed.data;

  // ─── 3) Rate-limit par salon (anti-abus kiosque compromis) ──
  // Compteur in-memory par instance Vercel. Pas parfait (reset au cold
  // start, plusieurs instances → multiplié par N), mais suffisant pour
  // bloquer un bot qui spammerait 10 scans/s.
  try {
    const limiterRef = adminDb.collection("salonRateLimits").doc(salonId);
    const limiterNow = Date.now();
    await adminDb.runTransaction(async (tx) => {
      const snap = await tx.get(limiterRef);
      const prev = snap.exists ? snap.data() ?? {} : {};
      const windowStart = (prev.windowStart as number) ?? 0;
      const count = (prev.count as number) ?? 0;
      if (limiterNow - windowStart < RATE_LIMIT_WINDOW_MS) {
        if (count >= RATE_LIMIT_MAX) {
          throw new Error("rate_limited");
        }
        tx.set(limiterRef, { windowStart, count: count + 1 }, { merge: true });
      } else {
        tx.set(limiterRef, { windowStart: limiterNow, count: 1 });
      }
    });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "rate_limited") {
      return withCors(
        NextResponse.json(
          { error: "rate_limited", retryAfterSeconds: 60 },
          { status: 429 },
        ),
        origin,
      );
    }
    // Pas critique si le rate-limiter lui-même échoue : on continue.
  }

  // ─── 4) Transaction coupe ───────────────────────────────────
  try {
    const result = await adminDb.runTransaction(async (tx) => {
      // 4a) Kiosque autorisé pour ce salon ?
      const salonRef = adminDb.collection("salons").doc(salonId);
      const salonSnap = await tx.get(salonRef);
      if (!salonSnap.exists) throw new Error("salon_not_found");
      const salonData = salonSnap.data() ?? {};
      const kioskUserIds = Array.isArray(salonData.kioskUserIds)
        ? (salonData.kioskUserIds as string[])
        : [];
      if (!kioskUserIds.includes(kioskUid)) {
        throw new Error("forbidden");
      }
      if (salonData.disabledAt && salonData.disabledAt > 0) {
        throw new Error("salon_disabled");
      }

      const customerRef = adminDb.collection("customers").doc(customerId);
      const customerSnap = await tx.get(customerRef);
      if (!customerSnap.exists) throw new Error("customer_not_found");
      const customer = customerSnap.data() as {
        currentCount?: number;
        totalCuts?: number;
        totalRewards?: number;
        salonId?: string;
        phone?: string;
        name?: string;
        photo?: string;
        vip?: boolean;
        notes?: string;
        pushToken?: string;
        pushEnabled?: boolean;
        subscriptionExpiresAt?: number;
        subscriptionSalonId?: string;
      };

      // 4b) Premier scan : un client sans salon est rattaché DÉFINITIVEMENT
      //     (comme salon « de rattachement ») au salon qui enregistre sa
      //     première coupe. Il pourra ensuite se faire coiffer ailleurs.
      const unattached = !customer.salonId;
      const homeSalonId = unattached ? salonId : (customer.salonId as string);

      // 4c) Sur quelle carte compter ? (le salon qui scanne, ou la carte de
      //     rattachement en fidélité partagée de chaîne)
      let homeOwnerId: string | undefined;
      let homeSalonData: Record<string, unknown> | undefined;
      if (!unattached && homeSalonId !== salonId) {
        const homeSnap = await tx.get(adminDb.collection("salons").doc(homeSalonId));
        homeSalonData = homeSnap.exists ? homeSnap.data() : undefined;
        homeOwnerId = homeSalonData?.ownerId as string | undefined;
      }
      const { cardSalonId, chainShared } = resolveCardSalonId({
        scanSalonId: salonId,
        customerSalonId: homeSalonId,
        scanSalonOwnerId: salonData.ownerId as string | undefined,
        scanSalonShared: !!salonData.loyaltySharedWithOwner,
        homeSalonOwnerId: homeOwnerId,
      });
      const cardSalonData = cardSalonId === salonId ? salonData : homeSalonData;

      const cardRef = adminDb.collection("loyaltyCards").doc(cardId(customerId, cardSalonId));
      const cardSnap = await tx.get(cardRef);
      const isHomeCard = cardSalonId === homeSalonId;

      // Carte existante, sinon : si c'est la carte de rattachement, on reprend
      // les compteurs déjà portés par le client (reprise des données d'avant) ;
      // sinon on part de zéro.
      const prev = cardSnap.exists ? (cardSnap.data() ?? {}) : null;
      const counters = prev
        ? {
            currentCount: Number(prev.currentCount ?? 0),
            totalCuts: Number(prev.totalCuts ?? 0),
            totalRewards: Number(prev.totalRewards ?? 0),
          }
        : isHomeCard && !unattached
          ? {
              currentCount: Number(customer.currentCount ?? 0),
              totalCuts: Number(customer.totalCuts ?? 0),
              totalRewards: Number(customer.totalRewards ?? 0),
            }
          : { currentCount: 0, totalCuts: 0, totalRewards: 0 };

      const threshold =
        (salonData.effectiveRewardThreshold as number | undefined) ??
        (salonData.rewardThreshold as number | undefined) ??
        4;

      const now = Date.now();
      const subscription = subscriptionApplies({
        expiresAt: customer.subscriptionExpiresAt,
        now,
        subscriptionSalonId: customer.subscriptionSalonId,
        customerSalonId: homeSalonId,
        scanSalonId: salonId,
        chainShared,
      });
      const out = applyScan({ counters, threshold, subscription });

      // 4d) Écritures : carte, client (si c'est sa carte de rattachement) et coupe.
      tx.set(
        cardRef,
        {
          id: cardRef.id,
          customerId,
          salonId: cardSalonId,
          salonName: String(cardSalonData?.name ?? ""),
          threshold,
          currentCount: out.currentCount,
          totalCuts: out.totalCuts,
          totalRewards: out.totalRewards,
          lastVisitAt: now,
          createdAt: prev ? Number(prev.createdAt ?? now) : now,
          // Copie des infos d'affichage : le salon liste ses clients à partir
          // de ses cartes (il ne peut pas lire la fiche d'un client venu d'ailleurs).
          customerName: String(customer.name ?? ""),
          customerPhone: String(customer.phone ?? ""),
          customerPhoto: String(customer.photo ?? ""),
          vip: prev ? prev.vip === true : isHomeCard && customer.vip === true,
          notes: prev ? String(prev.notes ?? "") : isHomeCard ? String(customer.notes ?? "") : "",
        },
        { merge: true },
      );

      if (unattached || isHomeCard) {
        tx.update(customerRef, {
          currentCount: out.currentCount,
          totalCuts: out.totalCuts,
          totalRewards: out.totalRewards,
          lastVisitAt: now,
          ...(unattached ? { salonId, attachedAt: now } : {}),
        });
      } else {
        tx.update(customerRef, { lastVisitAt: now });
      }

      const cutRef = adminDb.collection("cuts").doc();
      tx.set(cutRef, {
        id: cutRef.id,
        customerId,
        salonId,
        createdAt: now,
        wasReward: out.isReward,
        ...(subscription ? { isSubscription: true } : {}),
        ...(barberId ? { barberId } : {}),
        ...(barberName ? { barberName } : {}),
        price: subscription || out.isReward ? 0 : price ?? 0,
      });

      return {
        ok: true,
        cutId: cutRef.id,
        newCount: out.currentCount,
        wasReward: out.isReward,
        rewardUnlocked: out.rewardUnlocked,
        _notify: out.rewardUnlocked
          ? {
              customerToken: customer.pushEnabled === false ? undefined : customer.pushToken,
              customerName: customer.name ?? "",
              salonToken: (salonData.kioskPushToken as string | undefined) ?? undefined,
              salonName: String(salonData.name ?? ""),
              threshold,
            }
          : null,
      };
    });

    // 5) Seuil atteint → on prévient le client ET le salon (le client sait
    //    que sa prochaine coupe est offerte, le salon sait quoi préparer).
    //    Hors transaction et « au mieux » : un échec ne casse jamais le scan.
    const { _notify: notify, ...response } = result;
    if (notify) {
      await Promise.all([
        sendToTokenSafe(notify.customerToken, {
          title: "🎉 Ta prochaine coupe est offerte !",
          body: `Tu as atteint ${notify.threshold} coupes chez ${notify.salonName || "ton salon"}.`,
          data: { type: "reward", salonId },
        }),
        sendToTokenSafe(notify.salonToken, {
          title: "🎉 Coupe offerte débloquée",
          body: `${notify.customerName || "Un client"} a atteint ${notify.threshold} coupes : sa prochaine coupe est offerte.`,
          data: { type: "reward", customerId, salonId },
        }),
      ]);
    }

    return withCors(NextResponse.json(response), origin);
  } catch (e: unknown) {
    logServerError("cuts/add", e);
    const msg = e instanceof Error ? e.message : "";
    const known = [
      "salon_not_found",
      "salon_disabled",
      "forbidden",
      "customer_not_found",
    ];
    const out = known.includes(msg) ? msg : "internal_error";
    const status =
      out === "forbidden"
        ? 403
        : out === "salon_disabled"
          ? 403
          : out === "salon_not_found" || out === "customer_not_found"
            ? 404
            : 500;
    return withCors(
      NextResponse.json({ error: out }, { status }),
      origin,
    );
  }
}

// Silence `FieldValue` unused warning from the linter (kept for future
// atomic counter operations if we switch to FieldValue.increment).
void FieldValue;
void DAY_MS;
