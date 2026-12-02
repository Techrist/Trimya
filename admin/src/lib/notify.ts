import "server-only";
import { adminMessaging } from "./firebase-admin";
import { filterExpoTokens, sendPushBatch } from "./expo-push";

/**
 * Envoi de notifications à UN appareil, quel que soit son type de jeton :
 *  - jeton Expo (application native)  → API Expo Push ;
 *  - jeton Firebase (application web / PWA) → Firebase Cloud Messaging.
 *
 * Avant ce module, seules les applications natives pouvaient notifier : la
 * version web n'envoyait rien (fonction vide), et le serveur ignorait les
 * jetons web. Tout envoi passe maintenant par le serveur.
 */

export interface PushMessage {
  title: string;
  body: string;
  /** Données associées (type d'événement, identifiants…). Valeurs texte. */
  data?: Record<string, string>;
  /** Adresse ouverte au clic sur la notification (web). */
  link?: string;
}

export interface PushOutcome {
  ok: boolean;
  /** "expo" | "fcm" | "none" */
  channel: string;
  /** Jeton refusé définitivement (désinscrit) : on peut le retirer. */
  invalidToken?: boolean;
  error?: string;
}

const FCM_INVALID = new Set([
  "messaging/registration-token-not-registered",
  "messaging/invalid-registration-token",
  "messaging/invalid-argument",
]);

export async function sendToToken(
  token: string | undefined | null,
  msg: PushMessage,
): Promise<PushOutcome> {
  if (!token) return { ok: false, channel: "none", error: "no_token" };
  const data = msg.data ?? {};

  if (filterExpoTokens([token]).length === 1) {
    const r = await sendPushBatch([token], msg.title, msg.body, data);
    return {
      ok: r.delivered > 0,
      channel: "expo",
      ...(r.delivered > 0 ? {} : { error: r.errors[0] ?? "expo_failed" }),
    };
  }

  try {
    await adminMessaging.send({
      token,
      notification: { title: msg.title, body: msg.body },
      data,
      webpush: {
        notification: {
          icon: "/icons/icon-192.png",
          badge: "/icons/icon-192.png",
        },
        ...(msg.link ? { fcmOptions: { link: msg.link } } : {}),
      },
    });
    return { ok: true, channel: "fcm" };
  } catch (e) {
    const code = (e as { code?: string })?.code ?? "";
    return {
      ok: false,
      channel: "fcm",
      invalidToken: FCM_INVALID.has(code),
      error: code || (e instanceof Error ? e.message : "fcm_failed"),
    };
  }
}

/** Version « sans exception » : un échec de notification ne doit jamais casser l'action. */
export async function sendToTokenSafe(
  token: string | undefined | null,
  msg: PushMessage,
): Promise<PushOutcome> {
  try {
    return await sendToToken(token, msg);
  } catch (e) {
    return {
      ok: false,
      channel: "none",
      error: e instanceof Error ? e.message : "push_failed",
    };
  }
}
