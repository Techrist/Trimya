import "server-only";
import { adminAuth, adminDb } from "./firebase-admin";
import { renderInfoEmail, sendBrevoEmail } from "./brevo";
import { sendToTokenSafe } from "./notify";
import { unsubscribeUrl } from "./unsubscribe";
import { discountLabel, weekdaysLabel, type OfferSummary } from "./offers";

/**
 * Envoi d'une offre aux clients d'un salon (ceux qui ont une carte chez lui).
 *
 *  - notification : si le client a un jeton, n'a pas coupé les notifications
 *    et n'a pas refusé les offres ;
 *  - e-mail : UNIQUEMENT si le client a explicitement accepté (consentement
 *    enregistré dans customers/{id}/private/marketing), avec lien de
 *    désinscription signé.
 *
 * Plafonds : l'envoi d'e-mails partage le quota Brevo avec les codes de
 * connexion ; on limite donc chaque campagne.
 */
export const MAX_RECIPIENTS = 500;
export const EMAIL_CAP = 100;

export interface CampaignResult {
  recipients: number;
  push: number;
  email: number;
}

const fmtDate = (ms: number) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date(ms));

async function inChunks<T>(items: T[], size: number, fn: (x: T) => Promise<void>) {
  for (let i = 0; i < items.length; i += size) {
    await Promise.all(items.slice(i, i + size).map(fn));
  }
}

async function getAllChunked(refs: FirebaseFirestore.DocumentReference[]) {
  const out: FirebaseFirestore.DocumentSnapshot[] = [];
  for (let i = 0; i < refs.length; i += 100) {
    out.push(...(await adminDb.getAll(...refs.slice(i, i + 100))));
  }
  return out;
}

export async function sendOfferCampaign(
  salonId: string,
  salonName: string,
  offer: OfferSummary,
  currency = "FCFA",
): Promise<CampaignResult> {
  const cards = await adminDb
    .collection("loyaltyCards")
    .where("salonId", "==", salonId)
    .limit(MAX_RECIPIENTS)
    .get();
  const ids = [...new Set(cards.docs.map((d) => String(d.data().customerId ?? "")).filter(Boolean))];
  if (ids.length === 0) return { recipients: 0, push: 0, email: 0 };

  const customers = await getAllChunked(ids.map((id) => adminDb.collection("customers").doc(id)));
  const marketing = await getAllChunked(
    ids.map((id) => adminDb.collection("customers").doc(id).collection("private").doc("marketing")),
  );
  const mk = new Map(marketing.map((s) => [s.ref.parent.parent?.id ?? "", s.data() ?? {}]));

  const label = discountLabel(offer.type, offer.value, currency);
  const days = weekdaysLabel(offer.weekdays);
  const pushTitle = `${salonName} : ${label}`;
  const pushBody = `${offer.title} — ${days}, jusqu'au ${fmtDate(offer.endsAt)}`;

  // ── Notifications ──
  let push = 0;
  const pushTargets = customers.filter((c) => {
    const d = c.data();
    return !!d?.pushToken && d.pushEnabled !== false && mk.get(c.id)?.pushOptOut !== true;
  });
  await inChunks(pushTargets, 10, async (c) => {
    const out = await sendToTokenSafe(String(c.data()?.pushToken), {
      title: pushTitle,
      body: pushBody,
      data: { type: "offer", salonId },
      link: "https://app.trimya.app",
    });
    if (out.ok) push += 1;
  });

  // ── E-mails (consentement explicite uniquement) ──
  let email = 0;
  const optedIn = customers.filter((c) => mk.get(c.id)?.emailOptIn === true).slice(0, EMAIL_CAP);
  const addresses = new Map<string, string>();
  const missing: string[] = [];
  for (const c of optedIn) {
    const e = c.data()?.email;
    if (typeof e === "string" && e.includes("@")) addresses.set(c.id, e);
    else missing.push(c.id);
  }
  if (missing.length) {
    try {
      const res = await adminAuth.getUsers(missing.map((uid) => ({ uid })));
      for (const u of res.users) if (u.email) addresses.set(u.uid, u.email);
    } catch {
      /* ces clients ne recevront que la notification */
    }
  }
  await inChunks([...addresses.entries()], 10, async ([id, to]) => {
    const unsub = unsubscribeUrl(id);
    if (!unsub) return; // sans lien de désinscription valide, on n'envoie pas
    const { html, text } = renderInfoEmail({
      title: `${label} chez ${salonName}`,
      paragraphs: [
        offer.title,
        ...(offer.description ? [offer.description] : []),
        `Valable ${days}, jusqu'au ${fmtDate(offer.endsAt)}.`,
        `Tu reçois ce message parce que tu as accepté les offres des salons dans Trimya. Te désinscrire : ${unsub}`,
      ],
      cta: { label: "Ouvrir Trimya", url: "https://app.trimya.app" },
    });
    const r = await sendBrevoEmail({
      to,
      subject: `${salonName} : ${label}`,
      htmlContent: html,
      textContent: text,
      tags: ["offer-campaign"],
      headers: {
        "List-Unsubscribe": `<${unsub}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
    });
    if (r.ok) email += 1;
  });

  return { recipients: ids.length, push, email };
}
