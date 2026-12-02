import { getCurrentLocale, localeToBcp47 } from '@/i18n';
import { OfferSummary, OfferType } from '@/types';

/** « -50 % », « -1 000 FCFA » ou « 3 000 FCFA » selon le type d'offre. */
export function discountLabel(type: OfferType, value: number, currency = 'FCFA'): string {
  const n = new Intl.NumberFormat(localeToBcp47(getCurrentLocale())).format(value);
  if (type === 'percent') return `-${value} %`;
  if (type === 'amount') return `-${n} ${currency}`;
  return `${n} ${currency}`;
}

/** Nom court d'un jour (0 = dimanche), dans la langue de l'app. */
export function weekdayShort(d: number): string {
  // 7 janvier 2024 = dimanche.
  return new Date(2024, 0, 7 + d).toLocaleDateString(localeToBcp47(getCurrentLocale()), {
    weekday: 'short',
  });
}

export function weekdaysText(days: number[], allDays: string): string {
  if (days.length === 0 || days.length === 7) return allDays;
  return [...days].sort((a, b) => a - b).map(weekdayShort).join(', ');
}

export function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString(localeToBcp47(getCurrentLocale()), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Offres visibles maintenant (dans leur période). */
export function liveOffers(list: OfferSummary[] | undefined, now = Date.now()): OfferSummary[] {
  return (list ?? []).filter((o) => o.startsAt <= now && o.endsAt > now);
}
