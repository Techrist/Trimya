import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  getDocs,
  onSnapshot,
  orderBy,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { Customer, LoyaltyCard } from '@/types';
import { subscribeSalonCards } from './loyaltyCards';

export async function findCustomerByPhone(
  phone: string,
  salonId: string,
): Promise<Customer | null> {
  const q = query(
    collection(db, 'customers'),
    where('phone', '==', phone),
    where('salonId', '==', salonId),
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...(d.data() as Omit<Customer, 'id'>) };
}

export async function createCustomer(input: {
  id: string;
  phone: string;
  /** Prénom (affiché dans les greetings, listings, etc.) */
  name?: string;
  /** Nom de famille (optionnel à l'inscription) */
  lastName?: string;
  /** Email (optionnel à l'inscription, utile pour reçus / récupération) */
  email?: string;
  salonId: string;
  /** Preuve du consentement aux CGU et à la politique de confidentialité. */
  termsAcceptedAt?: number;
  termsVersion?: string;
}): Promise<Customer> {
  // On ne pose que les champs avec valeur non-vide pour ne pas écraser
  // avec des `undefined` côté Firestore.
  const customer: Customer = {
    id: input.id,
    phone: input.phone,
    salonId: input.salonId,
    currentCount: 0,
    totalCuts: 0,
    totalRewards: 0,
    createdAt: Date.now(),
    vip: false,
    notes: '',
    ...(input.name ? { name: input.name } : {}),
    ...(input.lastName ? { lastName: input.lastName } : {}),
    ...(input.email ? { email: input.email } : {}),
    ...(input.termsAcceptedAt
      ? {
          termsAcceptedAt: input.termsAcceptedAt,
          ...(input.termsVersion ? { termsVersion: input.termsVersion } : {}),
        }
      : {}),
  };
  await setDoc(doc(db, 'customers', input.id), customer);
  return customer;
}

export async function getCustomer(customerId: string): Promise<Customer | null> {
  const ref = doc(db, 'customers', customerId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<Customer, 'id'>) };
}

export function subscribeCustomer(
  customerId: string,
  cb: (customer: Customer | null) => void,
): () => void {
  const ref = doc(db, 'customers', customerId);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        cb(null);
        return;
      }
      cb({ id: snap.id, ...(snap.data() as Omit<Customer, 'id'>) });
    },
    (err) => {
      console.warn('[customers] subscribeCustomer error:', err.message);
      cb(null);
    },
  );
}

/**
 * Liste en temps réel des clients d'un salon :
 *  - ceux qui lui sont rattachés (fiche client, compteurs de leur carte ici) ;
 *  - ceux venus d'un autre salon (carte de fidélité de CE salon).
 * Un client garde ses points dans chaque salon : plus de « transfert ».
 */
export function subscribeSalonCustomers(
  salonId: string,
  cb: (customers: Customer[]) => void,
): () => void {
  let home: Customer[] = [];
  let cards: LoyaltyCard[] = [];
  const emit = () => {
    const homeIds = new Set(home.map((c) => c.id));
    const visitors: Customer[] = cards
      .filter((c) => !homeIds.has(c.customerId))
      .map((c) => ({
        id: c.customerId,
        phone: c.customerPhone || '',
        name: c.customerName || undefined,
        photo: c.customerPhoto || undefined,
        salonId,
        currentCount: c.currentCount,
        totalCuts: c.totalCuts,
        totalRewards: c.totalRewards,
        createdAt: c.createdAt,
        lastVisitAt: c.lastVisitAt,
        vip: c.vip === true,
        notes: c.notes || '',
      }));
    cb([...home, ...visitors]);
  };
  const unsubHome = onSnapshot(
    query(collection(db, 'customers'), where('salonId', '==', salonId)),
    (snap) => {
      home = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Customer, 'id'>),
      }));
      emit();
    },
    (err) => {
      console.warn('[customers] subscribeSalonCustomers error:', err.message);
      home = [];
      emit();
    },
  );
  const unsubCards = subscribeSalonCards(salonId, (list) => {
    cards = list;
    emit();
  });
  return () => {
    unsubHome();
    unsubCards();
  };
}

export async function setCustomerVip(customerId: string, vip: boolean): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), { vip });
}

export async function setCustomerNotes(customerId: string, notes: string): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), { notes });
}

export async function setCustomerName(customerId: string, name: string): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), { name: name.trim() });
}

export async function setCustomerPushEnabled(
  customerId: string,
  enabled: boolean,
): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), { pushEnabled: enabled });
}

export async function setCustomerPhoto(
  customerId: string,
  photo: string | null,
): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), { photo: photo ?? null });
}

/**
 * Met à jour le numéro de téléphone du client après une vérification
 * SMS réussie (cf. confirmPhoneChange dans services/auth.ts).
 * À appeler UNIQUEMENT après que Firebase Auth a accepté le changement,
 * sinon le doc Firestore devient incohérent avec auth.currentUser.phoneNumber.
 */
export async function setCustomerPhone(
  customerId: string,
  newPhoneE164: string,
): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), { phone: newPhoneE164 });
}

/**
 * Met à jour les informations personnelles : email, date de naissance,
 * préférences capillaires. Tous les champs sont optionnels et `null` efface
 * explicitement la valeur côté Firestore.
 */
export async function updateCustomerPersonalInfo(
  customerId: string,
  updates: {
    /** Nom de famille — distinct du prénom stocké dans `name`. */
    lastName?: string | null;
    email?: string | null;
    birthdate?: string | null; // ISO YYYY-MM-DD
    preferences?: {
      cutNote?: string | null;
      beardNote?: string | null;
      allergies?: string | null;
      favoriteBarberId?: string | null;
    };
  },
): Promise<void> {
  const patch: Record<string, unknown> = {};
  if (updates.lastName !== undefined) patch.lastName = updates.lastName ?? null;
  if (updates.email !== undefined) patch.email = updates.email ?? null;
  if (updates.birthdate !== undefined) patch.birthdate = updates.birthdate ?? null;
  if (updates.preferences) {
    // Merger champ par champ au lieu d'écraser tout le sous-objet. Sans
    // ce merge, enregistrer juste {cutNote, beardNote, allergies} depuis
    // ClientProfileScreen effacerait silencieusement `favoriteBarberId`
    // posé par ClientBarberDetailScreen (et inversement).
    for (const [k, v] of Object.entries(updates.preferences)) {
      if (v === undefined) continue;
      patch[`preferences.${k}`] = v;
    }
  }
  if (Object.keys(patch).length === 0) return;
  await updateDoc(doc(db, 'customers', customerId), patch);
}

/**
 * Marque le compte comme « demande de suppression » (soft-delete).
 * Une Cloud Function planifiée fera le hard-delete + anonymisation des
 * cuts liés après 30 jours de grâce (RGPD : période de réflexion).
 */
export async function requestAccountDeletion(customerId: string): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), {
    deletionRequestedAt: Date.now(),
  });
}

export async function cancelAccountDeletion(customerId: string): Promise<void> {
  await updateDoc(doc(db, 'customers', customerId), {
    deletionRequestedAt: null,
  });
}

/**
 * Lecture, par un kiosque, d'un client qu'il vient de scanner et qui n'est
 * encore rattaché à aucun salon (les règles Firestore ne l'autorisent pas :
 * la lecture passe par le serveur). Le rattachement définitif a lieu à la
 * première coupe enregistrée.
 */
export async function lookupCustomerForScan(
  customerId: string,
  salonId: string,
): Promise<Customer | null> {
  const user = auth.currentUser;
  if (!user) return null;
  const base = process.env.EXPO_PUBLIC_ADMIN_API_URL || 'https://admin.trimya.app';
  try {
    const res = await fetch(`${base}/api/customers/lookup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await user.getIdToken()}`,
      },
      body: JSON.stringify({ customerId, salonId }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { customer?: Customer };
    return data.customer ?? null;
  } catch {
    return null;
  }
}
