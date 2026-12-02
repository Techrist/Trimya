import { auth } from './firebase';

/**
 * URL du backend (Vercel) qui héberge `/api/notify`. Même valeur que pour
 * les autres appels serveur (`cuts.ts`, `account.ts`…).
 */
const ADMIN_API_URL =
  process.env.EXPO_PUBLIC_ADMIN_API_URL || 'https://admin.trimya.app';

export type NotifyRequest =
  | { kind: 'queue'; entryId: string; event: 'created' | 'updated' }
  | { kind: 'message'; customerId: string; preview: string }
  | { kind: 'homeRequest'; requestId: string }
  | { kind: 'homeRequestUpdate'; requestId: string }
  | { kind: 'reservation'; reservationId: string };

/**
 * Demande au serveur d'envoyer une notification (web comme natif). Le
 * serveur choisit le destinataire et le texte à partir de la base de
 * données ; ici on ne transmet que l'événement.
 *
 * « Au mieux » : une notification qui échoue ne doit jamais bloquer
 * l'action de l'utilisateur, donc cette fonction n'émet jamais d'erreur.
 * Elle renvoie true seulement si le serveur confirme l'envoi.
 */
export async function notifyServer(body: NotifyRequest): Promise<boolean> {
  try {
    const user = auth.currentUser;
    if (!user) return false;
    const idToken = await user.getIdToken();
    const res = await fetch(`${ADMIN_API_URL}/api/notify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { delivered?: boolean };
    return data.delivered === true;
  } catch {
    return false;
  }
}
