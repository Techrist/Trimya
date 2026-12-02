import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from './firebase';
import { ADMIN_API_URL } from './salonLocation';

/**
 * « Choisir ce salon » depuis la carte du site : le lien ouvre l'app avec
 * `?salon=<id>`. On garde l'id le temps que le client se connecte ou crée son
 * compte, puis le serveur le rattache (ou l'ajoute à « Mes salons »).
 */
const KEY = '@trimya/pendingSalonId';
const ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

/** Web : lit `?salon=` dans l'adresse, le mémorise, puis nettoie l'adresse. */
export async function capturePendingSalonFromUrl(): Promise<void> {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    const id = url.searchParams.get('salon');
    if (!id) return;
    if (ID_RE.test(id)) await AsyncStorage.setItem(KEY, id);
    url.searchParams.delete('salon');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch {
    /* sans effet : au pire le client choisit son salon à la main */
  }
}

export interface ChooseResult {
  attached: boolean;
  salonName: string;
}

/**
 * Applique le salon en attente. Renvoie le résultat si le salon a été
 * ajouté ; null s'il n'y avait rien à faire ou si le client n'a pas encore de
 * compte complet (on réessaiera au prochain affichage).
 */
export async function consumePendingSalon(): Promise<ChooseResult | null> {
  const id = await AsyncStorage.getItem(KEY);
  if (!id) return null;
  const user = auth.currentUser;
  if (!user) return null;
  try {
    const res = await fetch(`${ADMIN_API_URL}/api/customers/choose-salon`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await user.getIdToken()}`,
      },
      body: JSON.stringify({ salonId: id }),
    });
    if (res.ok) {
      await AsyncStorage.removeItem(KEY);
      return (await res.json()) as ChooseResult;
    }
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    // Salon inconnu ou désactivé : inutile de réessayer. Pas encore de fiche
    // client : on garde l'id pour plus tard.
    if (data.error === 'salon_not_found') await AsyncStorage.removeItem(KEY);
    return null;
  } catch {
    return null;
  }
}
