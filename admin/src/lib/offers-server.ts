import "server-only";
import { adminDb } from "./firebase-admin";
import { MAX_PUBLISHED_OFFERS, type OfferSummary } from "./offers";

/** Recopie les offres publiées et encore valides sur la fiche du salon. */
export async function syncActiveOffers(salonId: string): Promise<OfferSummary[]> {
  const now = Date.now();
  const snap = await adminDb
    .collection("salons")
    .doc(salonId)
    .collection("offers")
    .where("status", "==", "published")
    .get();
  const list: OfferSummary[] = snap.docs
    .map((d) => d.data())
    .filter((o) => Number(o.endsAt) > now)
    .sort((a, b) => Number(a.endsAt) - Number(b.endsAt))
    .slice(0, MAX_PUBLISHED_OFFERS)
    .map((o) => ({
      id: String(o.id),
      title: String(o.title),
      description: String(o.description ?? ""),
      type: o.type,
      value: Number(o.value),
      weekdays: Array.isArray(o.weekdays) ? o.weekdays : [],
      startsAt: Number(o.startsAt),
      endsAt: Number(o.endsAt),
    }));
  await adminDb.collection("salons").doc(salonId).update({ activeOffers: list });
  return list;
}

