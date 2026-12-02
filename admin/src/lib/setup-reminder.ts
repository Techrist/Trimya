import "server-only";
import { adminDb } from "./firebase-admin";
import { sendBrevoEmail } from "./brevo";
import { emailShell } from "./billing-notify";
import { sendToTokenSafe } from "./notify";

/**
 * Rappel quotidien aux salons dont la configuration n'est pas terminée.
 *
 * « Terminée » = le salon a enregistré sa position (sans elle il n'apparaît
 * pas sur la carte publique). Un salon n'est relancé qu'une fois par jour,
 * au plus MAX_REMINDERS fois, et jamais avant la fin de son activation ni
 * pendant qu'il est désactivé.
 *
 * Canaux : notification sur la tablette du salon (si elle est enregistrée)
 * et e-mail (e-mail de contact du salon s'il l'a renseigné, sinon e-mail de son compte Trimya Pro).
 */
export const MAX_REMINDERS = 14;
const DAY = 24 * 60 * 60 * 1000;

export interface SetupState {
  activatedAt?: number;
  disabledAt?: number;
  location?: unknown;
  createdAt?: number;
}

/** Vrai si le salon doit être relancé aujourd'hui. */
export function needsSetupReminder(
  s: SetupState,
  priv: { lastSetupReminderAt?: number; setupReminderCount?: number },
  now: number,
): boolean {
  if (!s.activatedAt || s.activatedAt <= 0) return false; // pas encore activé
  if (s.disabledAt) return false;
  if (s.location) return false;
  if ((priv.setupReminderCount ?? 0) >= MAX_REMINDERS) return false;
  // Premier rappel au moins 1 jour après l'activation.
  if (now - s.activatedAt < DAY) return false;
  // Un rappel par jour (20 h de marge pour absorber les décalages du cron).
  if (priv.lastSetupReminderAt && now - priv.lastSetupReminderAt < DAY - 4 * 60 * 60 * 1000) {
    return false;
  }
  return true;
}

export async function runSetupReminders(now = Date.now()): Promise<{ sent: number; errors: number }> {
  let sent = 0;
  let errors = 0;
  const snap = await adminDb.collection("salons").get();
  for (const doc of snap.docs) {
    try {
      const s = doc.data();
      const privRef = doc.ref.collection("private").doc("data");
      const priv = (await privRef.get()).data() ?? {};
      if (!needsSetupReminder(s, priv, now)) continue;

      const name = String(s.name ?? "ton salon");
      const title = "Place ton salon sur la carte Trimya";
      const body =
        "Il manque une dernière étape : enregistre l'adresse de ton salon. Les clients autour de toi pourront alors te trouver.";
      let delivered = false;

      const token = typeof s.kioskPushToken === "string" ? s.kioskPushToken : "";
      if (token) {
        const out = await sendToTokenSafe(token, {
          title,
          body: "Enregistre l'adresse de ton salon pour apparaître sur la carte.",
          data: { type: "setup" },
        });
        delivered = delivered || out.ok;
      }

      // Adresse : celle choisie par le salon (facultative), sinon l'e-mail du
      // compte Trimya Pro (celui qui a reçu la validation), sinon celle du
      // propriétaire de la chaîne.
      let email = String(priv.contactEmail ?? "");
      if (!email) {
        const acc = await adminDb
          .collection("accounts")
          .where("salonId", "==", doc.id)
          .limit(1)
          .get();
        const e = acc.docs[0]?.data()?.email;
        if (typeof e === "string") email = e;
      }
      if (!email && typeof s.ownerId === "string" && s.ownerId) {
        const owner = await adminDb.collection("owners").doc(s.ownerId).get();
        const e = owner.data()?.email;
        if (typeof e === "string") email = e;
      }
      if (email.includes("@")) {
        const { html, text } = emailShell(title, [
          `${name} est activé sur Trimya, mais son adresse n'est pas encore enregistrée.`,
          body,
          "Ouvre Trimya Pro (pro.trimya.app), va dans Profil, puis « Position du salon ».",
        ]);
        const res = await sendBrevoEmail({
          to: email,
          subject: `Trimya — ${title}`,
          htmlContent: html,
          textContent: text,
          tags: ["setup-reminder"],
        });
        delivered = delivered || res.ok;
      }

      // On compte la tentative même sans canal joignable : sinon un salon
      // sans e-mail ni tablette serait ré-évalué à chaque passage pour rien.
      await privRef.set(
        {
          lastSetupReminderAt: now,
          setupReminderCount: (priv.setupReminderCount ?? 0) + (delivered ? 1 : 0),
        },
        { merge: true },
      );
      if (delivered) sent += 1;
    } catch {
      errors += 1;
    }
  }
  return { sent, errors };
}
