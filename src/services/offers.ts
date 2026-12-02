import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { auth, db } from './firebase';
import { ADMIN_API_URL } from './salonLocation';
import { OfferType, SalonOffer } from '@/types';

export interface OfferDraft {
  title: string;
  description: string;
  type: OfferType;
  value: number;
  weekdays: number[];
  startsAt: number;
  endsAt: number;
}

export interface PublishResult {
  ok: boolean;
  notified?: {
    sent: boolean;
    reason?: 'plan_required' | 'already_notified' | 'daily_limit';
    push?: number;
    email?: number;
    recipients?: number;
  };
}

/** Offres du salon (liste de gestion), les plus récentes d'abord. */
export function subscribeSalonOffers(
  salonId: string,
  cb: (list: SalonOffer[]) => void,
): () => void {
  const q = query(collection(db, 'salons', salonId, 'offers'), where('status', '!=', 'removed'));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as SalonOffer);
      list.sort((a, b) => b.createdAt - a.createdAt);
      cb(list);
    },
    (err) => {
      console.warn('[offers] subscribeSalonOffers error:', err.message);
      cb([]);
    },
  );
}

async function call<T>(body: Record<string, unknown>): Promise<T> {
  const user = auth.currentUser;
  if (!user) throw new Error('not_authenticated');
  const res = await fetch(`${ADMIN_API_URL}/api/offers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${await user.getIdToken()}`,
    },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) throw new Error(data.error || `http_${res.status}`);
  return data;
}

export const saveOffer = (salonId: string, offer: OfferDraft, offerId?: string) =>
  call<{ ok: boolean; offerId: string }>({ action: 'save', salonId, offerId, offer });

export const publishOffer = (salonId: string, offerId: string, notify: boolean) =>
  call<PublishResult>({ action: 'publish', salonId, offerId, notify });

export const endOffer = (salonId: string, offerId: string) =>
  call<{ ok: boolean }>({ action: 'end', salonId, offerId });

export const removeOffer = (salonId: string, offerId: string) =>
  call<{ ok: boolean }>({ action: 'remove', salonId, offerId });
