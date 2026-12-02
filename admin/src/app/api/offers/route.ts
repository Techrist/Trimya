import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { PLAN_RANK, effectivePlan } from "@/lib/plans";
import {
  CAMPAIGN_MIN_GAP_MS,
  MAX_PUBLISHED_OFFERS,
  campaignAllowed,
  validateOffer,
} from "@/lib/offers";
import { sendOfferCampaign } from "@/lib/offer-campaign";
import { syncActiveOffers } from "@/lib/offers-server";

/**
 * POST /api/offers — gestion des offres spéciales d'un salon.
 *
 *  save     crée un brouillon ou modifie une offre (non terminée)
 *  publish  publie l'offre ; avec `notify`, prévient les clients du salon
 *  end      termine l'offre (elle disparaît chez les clients)
 *  remove   supprime l'offre
 *
 * Plans : créer et publier = Standard ou plus ; prévenir les clients = Pro.
 * Prévenir : au plus une campagne par jour et par salon, une seule fois par
 * offre. Les offres actives sont recopiées sur la fiche du salon
 * (`activeOffers`) pour que ses clients et la carte les lisent.
 */
const Offer = z.object({
  title: z.string().trim().min(3).max(60),
  description: z.string().trim().max(280).default(""),
  type: z.enum(["percent", "amount", "fixed"]),
  value: z.number(),
  weekdays: z.array(z.number().int().min(0).max(6)).max(7).default([]),
  startsAt: z.number(),
  endsAt: z.number(),
});

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("save"), salonId: z.string().min(1).max(128), offerId: z.string().max(128).optional(), offer: Offer }),
  z.object({ action: z.literal("publish"), salonId: z.string().min(1).max(128), offerId: z.string().min(1).max(128), notify: z.boolean().optional() }),
  z.object({ action: z.literal("end"), salonId: z.string().min(1).max(128), offerId: z.string().min(1).max(128) }),
  z.object({ action: z.literal("remove"), salonId: z.string().min(1).max(128), offerId: z.string().min(1).max(128) }),
]);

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
    await consumeLimit(`offers:${auth.uid}`, 60, 60 * 60 * 1000);

    const salonRef = adminDb.collection("salons").doc(b.salonId);
    const salonSnap = await salonRef.get();
    if (!salonSnap.exists) return json(origin, { error: "not_found" }, 404);
    const salon = salonSnap.data() ?? {};
    const kiosks = Array.isArray(salon.kioskUserIds) ? salon.kioskUserIds : [];
    if (!kiosks.includes(auth.uid) && salon.ownerId !== auth.uid) {
      return json(origin, { error: "forbidden" }, 403);
    }
    if (salon.disabledAt) return json(origin, { error: "salon_disabled" }, 403);

    const plan = effectivePlan(salon);
    if (PLAN_RANK[plan] < PLAN_RANK.standard) return json(origin, { error: "plan_required" }, 403);

    const offers = salonRef.collection("offers");
    const now = Date.now();

    if (b.action === "save") {
      const err = validateOffer(b.offer, now);
      if (err) return json(origin, { error: err }, 400);
      if (b.offerId) {
        const ref = offers.doc(b.offerId);
        const cur = await ref.get();
        if (!cur.exists) return json(origin, { error: "offer_not_found" }, 404);
        const st = cur.data()?.status;
        if (st === "ended" || st === "removed") return json(origin, { error: "offer_closed" }, 409);
        await ref.update({ ...b.offer, updatedAt: now });
        if (st === "published") await syncActiveOffers(b.salonId);
        return json(origin, { ok: true, offerId: b.offerId });
      }
      const ref = offers.doc();
      await ref.set({
        id: ref.id,
        ...b.offer,
        status: "draft",
        createdAt: now,
        updatedAt: now,
      });
      return json(origin, { ok: true, offerId: ref.id });
    }

    const ref = offers.doc(b.offerId);
    const cur = await ref.get();
    if (!cur.exists) return json(origin, { error: "offer_not_found" }, 404);
    const offer = cur.data() ?? {};

    if (b.action === "end" || b.action === "remove") {
      await ref.update({ status: b.action === "end" ? "ended" : "removed", updatedAt: now });
      await syncActiveOffers(b.salonId);
      return json(origin, { ok: true });
    }

    // publish
    if (offer.status === "ended" || offer.status === "removed") {
      return json(origin, { error: "offer_closed" }, 409);
    }
    const err = validateOffer(offer as never, now);
    if (err) return json(origin, { error: err }, 400);
    if (offer.status !== "published") {
      const published = await offers.where("status", "==", "published").get();
      const live = published.docs.filter((d) => Number(d.data().endsAt) > now).length;
      if (live >= MAX_PUBLISHED_OFFERS) return json(origin, { error: "too_many_offers" }, 409);
      await ref.update({ status: "published", publishedAt: now, updatedAt: now });
    }
    const list = await syncActiveOffers(b.salonId);

    // Prévenir les clients : Pro, une seule fois par offre, une campagne par jour.
    let notified: { sent: boolean; reason?: string; push?: number; email?: number; recipients?: number } = {
      sent: false,
    };
    if (b.notify) {
      const privRef = salonRef.collection("private").doc("data");
      if (PLAN_RANK[plan] < PLAN_RANK.pro) {
        notified = { sent: false, reason: "plan_required" };
      } else if (offer.notifiedAt) {
        notified = { sent: false, reason: "already_notified" };
      } else {
        const priv = (await privRef.get()).data() ?? {};
        if (!campaignAllowed(priv.lastOfferCampaignAt, now)) {
          notified = { sent: false, reason: "daily_limit" };
        } else {
          // On réserve le créneau AVANT l'envoi : deux publications presque
          // simultanées ne doivent pas doubler la campagne.
          await privRef.set({ lastOfferCampaignAt: now }, { merge: true });
          await ref.update({ notifiedAt: now });
          const summary = list.find((o) => o.id === b.offerId);
          const r = summary
            ? await sendOfferCampaign(b.salonId, String(salon.name ?? ""), summary, String(salon.currency ?? "FCFA"))
            : { recipients: 0, push: 0, email: 0 };
          notified = { sent: true, ...r };
        }
      }
    }
    return json(origin, { ok: true, notified, gapHours: CAMPAIGN_MIN_GAP_MS / 3600000 });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("offers", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
