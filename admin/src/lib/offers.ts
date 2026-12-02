/**
 * Offres spéciales des salons : règles pures (sans base de données).
 *
 * Une offre = un libellé, un type de remise, une période (début, fin) et,
 * facultativement, des jours de la semaine (vide = tous les jours). Le salon
 * applique la remise au comptoir : l'application n'en calcule pas le prix.
 */

export type OfferType = "percent" | "amount" | "fixed";
export type OfferStatus = "draft" | "published" | "ended" | "removed";

export const MAX_PUBLISHED_OFFERS = 5;
export const MAX_PERIOD_MS = 366 * 24 * 60 * 60 * 1000;

export interface OfferInput {
  title: string;
  description: string;
  type: OfferType;
  value: number;
  /** 0 = dimanche … 6 = samedi. Vide = tous les jours de la période. */
  weekdays: number[];
  startsAt: number;
  endsAt: number;
}

/** Résumé copié sur la fiche du salon (lisible par ses clients). */
export interface OfferSummary {
  id: string;
  title: string;
  description: string;
  type: OfferType;
  value: number;
  weekdays: number[];
  startsAt: number;
  endsAt: number;
}

export type OfferError =
  | "invalid_title"
  | "invalid_value"
  | "invalid_weekdays"
  | "invalid_period";

export function validateOffer(o: OfferInput, now: number): OfferError | null {
  if (o.title.trim().length < 3 || o.title.length > 60) return "invalid_title";
  if (!Number.isFinite(o.value) || o.value <= 0) return "invalid_value";
  if (o.type === "percent" && (o.value > 100 || !Number.isInteger(o.value))) return "invalid_value";
  if (o.type !== "percent" && !Number.isInteger(o.value)) return "invalid_value";
  if (o.value > 10_000_000) return "invalid_value";
  if (
    o.weekdays.some((d) => !Number.isInteger(d) || d < 0 || d > 6) ||
    new Set(o.weekdays).size !== o.weekdays.length
  ) {
    return "invalid_weekdays";
  }
  if (!(o.endsAt > o.startsAt) || o.endsAt <= now || o.endsAt - o.startsAt > MAX_PERIOD_MS) {
    return "invalid_period";
  }
  return null;
}

/** L'offre est-elle dans sa période de validité ? */
export function isInPeriod(o: { startsAt: number; endsAt: number }, now: number): boolean {
  return now >= o.startsAt && now < o.endsAt;
}

/** Libellé court de la remise : « -50 % », « -1 000 FCFA », « 3 000 FCFA ». */
export function discountLabel(type: OfferType, value: number, currency = "FCFA"): string {
  const n = new Intl.NumberFormat("fr-FR").format(value);
  if (type === "percent") return `-${value} %`;
  if (type === "amount") return `-${n} ${currency}`;
  return `${n} ${currency}`;
}

const DAY_NAMES = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

export function weekdaysLabel(weekdays: number[]): string {
  if (weekdays.length === 0 || weekdays.length === 7) return "tous les jours";
  return [...weekdays].sort((a, b) => a - b).map((d) => DAY_NAMES[d]).join(", ");
}

/**
 * Campagne : au plus une par jour et par salon. On garde une marge de 4 h
 * pour que « tous les jours à la même heure » ne soit pas refusé de peu.
 */
export const CAMPAIGN_MIN_GAP_MS = 20 * 60 * 60 * 1000;
export function campaignAllowed(lastAt: number | undefined, now: number): boolean {
  return !lastAt || now - lastAt >= CAMPAIGN_MIN_GAP_MS;
}
