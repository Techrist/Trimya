import {
  doc,
  collection,
  runTransaction,
  query,
  where,
  onSnapshot,
  getDocs,
  getDoc,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { Cut, ScanResult, isSubscriptionActive } from '@/types';
import { REWARD_THRESHOLD } from '@/theme';

/**
 * URL du backend admin Vercel qui héberge `/api/cuts/add`. Remplace la
 * Cloud Function `addCutSecure` (plan Blaze non activé au Cameroun).
 */
const ADMIN_API_URL =
  process.env.EXPO_PUBLIC_ADMIN_API_URL || 'https://admin.trimya.app';

/**
 * Charge un salon de façon défensive (renvoie null si introuvable ou erreur de
 * permissions). Utilisé pour lire ownerId / rewardThreshold avant la transaction
 * d'addCut sans planter si quoi que ce soit échoue.
 */
async function tx_get_salon_safe(salonId: string): Promise<
  | {
      ownerId?: string;
      rewardThreshold?: number;
      effectiveRewardThreshold?: number;
      loyaltySharedWithOwner?: boolean;
    }
  | null
> {
  try {
    const snap = await getDoc(doc(db, 'salons', salonId));
    if (!snap.exists()) return null;
    const d = snap.data() as Record<string, unknown>;
    return {
      ownerId: d.ownerId as string | undefined,
      rewardThreshold: d.rewardThreshold as number | undefined,
      effectiveRewardThreshold: d.effectiveRewardThreshold as number | undefined,
      loyaltySharedWithOwner: d.loyaltySharedWithOwner as boolean | undefined,
    };
  } catch {
    return null;
  }
}

/**
 * Atomically add a cut for a customer in a given salon.
 * - Increments currentCount.
 * - If currentCount reaches REWARD_THRESHOLD before this cut (i.e. this cut IS the reward),
 *   the cut is marked as reward and counter resets to 0.
 *
 * Model: 4 paid cuts → 5th is free (reward).
 *   currentCount 0..3 → +1 paid cut, counter becomes 1..4
 *   currentCount 4   → this cut is the FREE reward, counter resets to 0
 *
 * Optional barberId/barberName/price track who did the cut and how much
 * was charged (price is forced to 0 for reward cuts).
 */
/**
 * Tente l'appel Cloud Function sécurisée `addCutSecure` (rate-limit +
 * anti-replay + App Check). Si la fonction n'est pas encore déployée
 * (`unavailable` / `not-found`), retombe sur la transaction client
 * (mode legacy). Cette stratégie permet de migrer progressivement sans
 * casser l'app pendant que la fonction est en cours de déploiement.
 */
export async function addCut(params: {
  customerId: string;
  salonId: string;
  barberId?: string;
  barberName?: string;
  price?: number;
  /** Si fourni : `exp` du payload QR v3 → vérifié serveur. */
  qrExp?: number;
}): Promise<ScanResult> {
  const { customerId, salonId, barberId, barberName, price } = params;
  void params.qrExp; // reservé pour une future vérif serveur anti-replay

  // ─── Appel endpoint Vercel admin `/api/cuts/add` ───
  // Remplace l'ancienne Cloud Function `addCutSecure` qui n'a jamais été
  // déployée (plan Blaze non activé). L'endpoint réplique la même
  // transaction : vérif kiosque + anti cross-salon abusif + rate-limit
  // par salon + create cut + update customer counters.
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Session kiosque manquante — redémarre l\'application.');
  }
  try {
    const idToken = await user.getIdToken();
    const res = await fetch(`${ADMIN_API_URL}/api/cuts/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        customerId,
        salonId,
        ...(barberId ? { barberId } : {}),
        ...(barberName ? { barberName } : {}),
        ...(price !== undefined ? { price } : {}),
      }),
    });
    if (res.ok) {
      const r = (await res.json()) as {
        ok: true;
        cutId: string;
        newCount: number;
        wasReward: boolean;
        rewardUnlocked: boolean;
      };
      return {
        customer: {
          id: customerId,
          phone: '',
          salonId,
          currentCount: r.newCount,
          totalCuts: 0,
          totalRewards: 0,
          createdAt: 0,
          lastVisitAt: Date.now(),
        },
        newCount: r.newCount,
        wasReward: r.wasReward,
        rewardUnlocked: r.rewardUnlocked,
      };
    }
    // Erreurs applicatives (forbidden, wrong_salon, customer_not_found…)
    // → on les remonte telles quelles pour que humanizeError puisse les
    // mapper vers un message utilisateur.
    const data = await res.json().catch(() => ({ error: 'internal_error' }));
    const serverCode = (data as { error?: string }).error ?? 'internal_error';
    throw new Error(serverCode);
  } catch (e: unknown) {
    // En dev local uniquement : si le endpoint Vercel est injoignable
    // (admin pas lancé en local sur :3000), on retombe sur la transaction
    // client pour pouvoir tester sans serveur admin.
    const msg = e instanceof Error ? e.message : '';
    const networkError =
      msg.includes('Failed to fetch') ||
      msg.includes('NetworkError') ||
      msg === 'Network request failed';
    if (!__DEV__ || !networkError) throw e;
  }

  const customerRef = doc(db, 'customers', customerId);
  const cutRef = doc(collection(db, 'cuts'));

  // Pré-charge le salon scanneur pour récupérer son seuil de récompense.
  // Lecture hors transaction OK : la valeur change rarement et seuls
  // les écritures critiques (counters) sont dans la transaction.
  const scanningSalonSnap = await tx_get_salon_safe(salonId);
  const salonRewardThreshold =
    scanningSalonSnap?.effectiveRewardThreshold ??
    scanningSalonSnap?.rewardThreshold ??
    REWARD_THRESHOLD;
  const scanningSalonOwnerId = scanningSalonSnap?.ownerId;
  const scanningSalonLoyaltyShared = !!scanningSalonSnap?.loyaltySharedWithOwner;

  return runTransaction(db, async (tx) => {
    const snap = await tx.get(customerRef);
    if (!snap.exists()) {
      throw new Error('Client introuvable.');
    }
    const data = snap.data() as {
      currentCount: number;
      totalCuts: number;
      totalRewards: number;
      salonId: string;
      phone: string;
      name?: string;
      subscriptionExpiresAt?: number;
    };

    // ─── Vérification salon : strict OU partagé sur la chaîne ────
    if (data.salonId !== salonId) {
      // Cross-salon : on autorise uniquement si le salon scanneur partage
      // la même chaîne (même owner) ET que l'owner a activé la fidélité partagée.
      // Pour cela on charge le salon d'origine du client pour comparer ownerId.
      const homeSalon = await tx_get_salon_safe(data.salonId);
      const sameOwner =
        !!scanningSalonOwnerId &&
        homeSalon?.ownerId === scanningSalonOwnerId;
      if (!sameOwner || !scanningSalonLoyaltyShared) {
        throw new Error('Ce client appartient à un autre salon.');
      }
      // OK : cross-salon shared autorisé, on continue.
    }

    // ─── Cas client abonné (coupes illimitées) ────────────────
    // Le compteur 4/4 ne bouge pas, ce n'est pas une récompense fidélité,
    // mais on log la coupe et on incrémente totalCuts (statistique d'activité).
    const subscribed = isSubscriptionActive({
      subscriptionExpiresAt: data.subscriptionExpiresAt,
    });
    if (subscribed) {
      tx.update(customerRef, {
        totalCuts: data.totalCuts + 1,
        lastVisitAt: Date.now(),
        // currentCount et totalRewards INCHANGÉS
      });

      const cut: Cut = {
        id: cutRef.id,
        customerId,
        salonId,
        createdAt: Date.now(),
        wasReward: false,
        isSubscription: true,
        ...(barberId ? { barberId } : {}),
        ...(barberName ? { barberName } : {}),
        // Prix forcé à 0 : le client a déjà payé via son abonnement
        price: 0,
      };
      tx.set(cutRef, cut);

      return {
        customer: {
          id: customerId,
          phone: data.phone,
          name: data.name,
          salonId,
          currentCount: data.currentCount,
          totalCuts: data.totalCuts + 1,
          totalRewards: data.totalRewards,
          createdAt: 0,
          lastVisitAt: Date.now(),
          subscriptionExpiresAt: data.subscriptionExpiresAt,
        },
        newCount: data.currentCount,
        wasReward: false,
        rewardUnlocked: false,
      };
    }

    // ─── Cas standard fidélité X/N ─────────────────────────────
    // N = seuil dynamique calculé depuis le salon scanneur.
    const isReward = data.currentCount >= salonRewardThreshold;
    const newCount = isReward ? 0 : data.currentCount + 1;
    const rewardUnlocked = !isReward && newCount === salonRewardThreshold;

    tx.update(customerRef, {
      currentCount: newCount,
      totalCuts: data.totalCuts + 1,
      totalRewards: data.totalRewards + (isReward ? 1 : 0),
      lastVisitAt: Date.now(),
    });

    const cut: Cut = {
      id: cutRef.id,
      customerId,
      salonId,
      createdAt: Date.now(),
      wasReward: isReward,
      ...(barberId ? { barberId } : {}),
      ...(barberName ? { barberName } : {}),
      price: isReward ? 0 : (price ?? 0),
    };
    tx.set(cutRef, cut);

    return {
      customer: {
        id: customerId,
        phone: data.phone,
        name: data.name,
        salonId,
        currentCount: newCount,
        totalCuts: data.totalCuts + 1,
        totalRewards: data.totalRewards + (isReward ? 1 : 0),
        createdAt: 0,
        lastVisitAt: Date.now(),
      },
      newCount,
      wasReward: isReward,
      rewardUnlocked,
    };
  });
}

export function subscribeSalonCuts(
  salonId: string,
  cb: (cuts: Cut[]) => void,
): () => void {
  const q = query(collection(db, 'cuts'), where('salonId', '==', salonId));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Cut, 'id'>),
      }));
      list.sort((a, b) => b.createdAt - a.createdAt);
      cb(list);
    },
    (err) => {
      console.warn('[cuts] subscribeSalonCuts error:', err.message);
      cb([]);
    },
  );
}

export async function getRecentCuts(
  customerId: string,
  max = 50,
): Promise<Cut[]> {
  const q = query(
    collection(db, 'cuts'),
    where('customerId', '==', customerId),
  );
  const snap = await getDocs(q);
  const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Cut, 'id'>) }));
  list.sort((a, b) => b.createdAt - a.createdAt);
  return list.slice(0, max);
}

/**
 * Coupes d'un client. Côté salon, passer `salonId` : la requête est alors
 * limitée aux coupes faites dans CE salon (les règles de sécurité l'exigent,
 * et un salon n'a pas à voir les coupes faites ailleurs).
 */
export function subscribeRecentCuts(
  customerId: string,
  cb: (cuts: Cut[]) => void,
  max = 50,
  salonId?: string,
): () => void {
  const q = salonId
    ? query(
        collection(db, 'cuts'),
        where('customerId', '==', customerId),
        where('salonId', '==', salonId),
      )
    : query(collection(db, 'cuts'), where('customerId', '==', customerId));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Cut, 'id'>) }));
      list.sort((a, b) => b.createdAt - a.createdAt);
      cb(list.slice(0, max));
    },
    (err) => {
      console.warn('[cuts] subscribeRecentCuts error:', err.message);
      cb([]);
    },
  );
}
