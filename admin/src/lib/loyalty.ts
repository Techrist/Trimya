/**
 * Cartes de fidélité PAR SALON.
 *
 * Avant : le client n'avait qu'un salon et qu'un compteur ; changer de salon
 * (« migration ») remettait tout à zéro.
 * Maintenant : une carte `loyaltyCards/{customerId}__{salonId}` par salon où
 * le client s'est fait coiffer. Un scan incrémente la carte du salon qui
 * scanne ; les points des autres salons sont conservés.
 *
 * Le document `customers/{id}` garde le salon de rattachement (le premier) et
 * reflète SA carte (compteurs), pour que tout ce qui lit encore ces champs
 * (QR, profil, console admin, messagerie, file d'attente) continue de marcher.
 *
 * Ce fichier ne contient que de la logique pure, testable sans base de données.
 */

export interface Counters {
  currentCount: number;
  totalCuts: number;
  totalRewards: number;
}

export const cardId = (customerId: string, salonId: string): string =>
  `${customerId}__${salonId}`;

/**
 * Sur quelle carte compter ce scan ?
 *  - cas général : celle du salon qui scanne ;
 *  - fidélité PARTAGÉE de chaîne (même propriétaire, option activée sur le
 *    salon qui scanne) : celle du salon de rattachement du client, comme
 *    avant — une carte unique pour toute la chaîne.
 */
export function resolveCardSalonId(p: {
  scanSalonId: string;
  customerSalonId: string;
  scanSalonOwnerId?: string;
  scanSalonShared: boolean;
  homeSalonOwnerId?: string;
}): { cardSalonId: string; chainShared: boolean } {
  const home = p.customerSalonId;
  const chainShared =
    !!home &&
    home !== p.scanSalonId &&
    p.scanSalonShared &&
    !!p.scanSalonOwnerId &&
    p.scanSalonOwnerId === p.homeSalonOwnerId;
  return { cardSalonId: chainShared ? home : p.scanSalonId, chainShared };
}

/**
 * L'abonnement « coupes illimitées » est vendu par UN salon : il ne doit pas
 * rendre gratuites les coupes d'un autre salon. (Fidélité partagée de chaîne :
 * comportement historique conservé, l'abonnement vaut dans toute la chaîne.)
 */
export function subscriptionApplies(p: {
  expiresAt?: number;
  now: number;
  subscriptionSalonId?: string;
  customerSalonId: string;
  scanSalonId: string;
  chainShared: boolean;
}): boolean {
  if (!(typeof p.expiresAt === "number" && p.expiresAt > p.now)) return false;
  if (p.chainShared) return true;
  const soldBy = p.subscriptionSalonId || p.customerSalonId;
  return soldBy === p.scanSalonId;
}

export interface ScanOutcome extends Counters {
  isReward: boolean;
  rewardUnlocked: boolean;
}

/**
 * Applique une coupe à un compteur.
 * Modèle : `threshold` coupes payées, la suivante est offerte.
 *  - compteur < seuil  → coupe payante, compteur + 1 ;
 *  - compteur >= seuil → coupe OFFERTE, compteur remis à 0.
 * `rewardUnlocked` est vrai au moment où le seuil est atteint (la prochaine
 * coupe sera offerte) : c'est là qu'on prévient le client et le salon.
 */
export function applyScan(p: {
  counters: Counters;
  threshold: number;
  subscription: boolean;
}): ScanOutcome {
  const c = p.counters;
  if (p.subscription) {
    return {
      currentCount: c.currentCount,
      totalCuts: c.totalCuts + 1,
      totalRewards: c.totalRewards,
      isReward: false,
      rewardUnlocked: false,
    };
  }
  const isReward = c.currentCount >= p.threshold;
  const newCount = isReward ? 0 : c.currentCount + 1;
  return {
    currentCount: newCount,
    totalCuts: c.totalCuts + 1,
    totalRewards: c.totalRewards + (isReward ? 1 : 0),
    isReward,
    rewardUnlocked: !isReward && newCount === p.threshold,
  };
}
