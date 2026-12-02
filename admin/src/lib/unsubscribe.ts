import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Lien de désinscription des e-mails promotionnels : signé (HMAC) pour qu'on
 * ne puisse pas désinscrire quelqu'un d'autre en devinant son identifiant.
 */
function secret(): string | null {
  return process.env.UNSUBSCRIBE_SECRET || process.env.CRON_SECRET || null;
}

export function unsubscribeToken(customerId: string): string | null {
  const s = secret();
  if (!s) return null;
  return createHmac("sha256", s).update(`unsub:${customerId}`).digest("hex").slice(0, 32);
}

export function verifyUnsubscribe(customerId: string, token: string): boolean {
  const expected = unsubscribeToken(customerId);
  if (!expected || token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

export function unsubscribeUrl(customerId: string): string | null {
  const t = unsubscribeToken(customerId);
  if (!t) return null;
  return `https://www.trimya.app/api/offers/unsubscribe?c=${encodeURIComponent(customerId)}&t=${t}`;
}
