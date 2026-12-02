import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { LoyaltyCard } from '@/types';

/**
 * Cartes de fidélité par salon. Elles sont ÉCRITES par le serveur lors d'un
 * scan (POST /api/cuts/add) ; ici on ne fait que les lire (et, côté salon,
 * modifier les notes et le statut VIP propres à ce salon).
 */

export const cardDocId = (customerId: string, salonId: string): string =>
  `${customerId}__${salonId}`;

/** Les salons où le client s'est fait coiffer, du plus récent au plus ancien. */
export function subscribeCustomerCards(
  customerId: string,
  cb: (cards: LoyaltyCard[]) => void,
): () => void {
  const q = query(collection(db, 'loyaltyCards'), where('customerId', '==', customerId));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ ...(d.data() as LoyaltyCard), id: d.id }));
      list.sort((a, b) => (b.lastVisitAt || 0) - (a.lastVisitAt || 0));
      cb(list);
    },
    (err) => {
      console.warn('[loyaltyCards] subscribeCustomerCards error:', err.message);
      cb([]);
    },
  );
}

/** Les cartes d'un salon (ses clients). */
export function subscribeSalonCards(
  salonId: string,
  cb: (cards: LoyaltyCard[]) => void,
): () => void {
  const q = query(collection(db, 'loyaltyCards'), where('salonId', '==', salonId));
  return onSnapshot(
    q,
    (snap) => cb(snap.docs.map((d) => ({ ...(d.data() as LoyaltyCard), id: d.id }))),
    (err) => {
      console.warn('[loyaltyCards] subscribeSalonCards error:', err.message);
      cb([]);
    },
  );
}

/** La carte d'un client dans un salon (null s'il n'en a pas encore). */
export function subscribeCard(
  customerId: string,
  salonId: string,
  cb: (card: LoyaltyCard | null) => void,
): () => void {
  return onSnapshot(
    doc(db, 'loyaltyCards', cardDocId(customerId, salonId)),
    (snap) => cb(snap.exists() ? ({ ...(snap.data() as LoyaltyCard), id: snap.id }) : null),
    (err) => {
      console.warn('[loyaltyCards] subscribeCard error:', err.message);
      cb(null);
    },
  );
}

/** Statut VIP / notes d'un client DANS ce salon (invisibles des autres salons). */
export async function updateCardPrivate(
  customerId: string,
  salonId: string,
  patch: { vip?: boolean; notes?: string },
): Promise<void> {
  await updateDoc(doc(db, 'loyaltyCards', cardDocId(customerId, salonId)), patch);
}
