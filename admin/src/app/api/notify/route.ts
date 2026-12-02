import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { sendToTokenSafe } from "@/lib/notify";

/**
 * POST /api/notify — notifications déclenchées par l'application.
 *
 * Remplace l'envoi direct depuis l'appli (qui ne marchait que sur mobile
 * natif : sur la version web la fonction d'envoi était vide, donc le salon
 * ne recevait jamais « Client en route », les messages ni les demandes à
 * domicile).
 *
 * Le serveur reconstruit le message à partir de la base : l'appelant ne
 * choisit ni le destinataire ni le texte (sauf l'aperçu d'un message, borné).
 *
 *   { kind: "queue",       entryId, event: "created" | "updated" }
 *       client → salon   (« Client en route »)
 *   { kind: "message",     customerId, preview }
 *       client → salon  ou  salon → client
 *   { kind: "homeRequest", requestId }
 *       client → salon   (demande de coiffure à domicile)
 *   { kind: "homeRequestUpdate", requestId }
 *       salon → client   (confirmée, proposition, refus, terminée)
 *   { kind: "reservation", reservationId }
 *       client → salon (nouvelle demande, réponse à une proposition)
 *       ou salon → client (confirmé, refusé, autre créneau)
 *
 * Sécurité : Bearer Firebase ; l'appelant doit être le client concerné ou un
 * kiosque du salon concerné ; 60 appels / 10 min / appelant.
 */
const Body = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("queue"),
    entryId: z.string().min(1).max(128),
    event: z.enum(["created", "updated"]),
  }),
  z.object({
    kind: z.literal("message"),
    customerId: z.string().min(1).max(128),
    preview: z.string().max(400),
  }),
  z.object({
    kind: z.literal("homeRequest"),
    requestId: z.string().min(1).max(128),
  }),
  z.object({
    kind: z.literal("homeRequestUpdate"),
    requestId: z.string().min(1).max(128),
  }),
  z.object({
    kind: z.literal("reservation"),
    reservationId: z.string().min(1).max(128),
  }),
]);

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function formatEta(min: number): string {
  return min >= 60 ? `${Math.round(min / 60)} h` : `${min} min`;
}

async function salonToken(salonId: string): Promise<string | undefined> {
  if (!salonId) return undefined;
  const s = await adminDb.collection("salons").doc(salonId).get();
  const t = s.data()?.kioskPushToken;
  return typeof t === "string" && t ? t : undefined;
}

async function isKioskOf(salonId: string, uid: string): Promise<boolean> {
  if (!salonId) return false;
  const s = await adminDb.collection("salons").doc(salonId).get();
  const ids = s.data()?.kioskUserIds;
  return Array.isArray(ids) && ids.includes(uid);
}

export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const auth = await requireUid(req, origin);
  if ("res" in auth) return auth.res;

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json(origin, { error: "invalid_json" }, 400);
  }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json(origin, { error: "invalid_payload" }, 400);
  const b = parsed.data;

  try {
    await consumeLimit(`notify:${auth.uid}`, 60, 10 * 60 * 1000);

    if (b.kind === "queue") {
      const snap = await adminDb.collection("queueEntries").doc(b.entryId).get();
      if (!snap.exists) return json(origin, { error: "not_found" }, 404);
      const e = snap.data() ?? {};
      if (e.customerId !== auth.uid) return json(origin, { error: "forbidden" }, 403);

      const who = text(e.customerName) || text(e.customerPhone) || "Un client";
      const eta = Number(e.etaMinutes) || 0;
      const out = await sendToTokenSafe(await salonToken(text(e.salonId)), {
        title: b.event === "created" ? "🚶 Client en route" : "🔄 Heure d'arrivée mise à jour",
        body: `${who} arrive dans ${formatEta(eta)}.`,
        data: { type: "queue", entryId: b.entryId, salonId: text(e.salonId) },
      });
      return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
    }

    if (b.kind === "message") {
      const cSnap = await adminDb.collection("customers").doc(b.customerId).get();
      if (!cSnap.exists) return json(origin, { error: "not_found" }, 404);
      const c = cSnap.data() ?? {};
      const preview = b.preview.trim().slice(0, 140) || "Nouveau message";

      if (auth.uid === b.customerId) {
        // client → salon
        const out = await sendToTokenSafe(await salonToken(text(c.salonId)), {
          title: text(c.name) ? `Message de ${text(c.name)}` : "Nouveau message client",
          body: preview,
          data: { type: "message", customerId: b.customerId },
        });
        return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
      }
      // salon → client
      if (!(await isKioskOf(text(c.salonId), auth.uid))) {
        return json(origin, { error: "forbidden" }, 403);
      }
      if (c.pushEnabled === false) return json(origin, { ok: true, delivered: false, channel: "none" });
      const out = await sendToTokenSafe(text(c.pushToken), {
        title: "Nouveau message du salon",
        body: preview,
        data: { type: "message", customerId: b.customerId },
      });
      return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
    }

    if (b.kind === "reservation") {
      const snap = await adminDb.collection("reservations").doc(b.reservationId).get();
      if (!snap.exists) return json(origin, { error: "not_found" }, 404);
      const r = snap.data() ?? {};
      const data = { type: "reservation", reservationId: b.reservationId };
      const status = text(r.status);

      if (r.customerId === auth.uid) {
        // client → salon
        const who = text(r.customerName) || text(r.customerPhone) || "Un client";
        const out = await sendToTokenSafe(await salonToken(text(r.salonId)), {
          title: status === "pending" ? "📅 Nouvelle demande de rendez-vous" : "📅 Rendez-vous mis à jour",
          body: status === "pending" ? `${who} demande un rendez-vous.` : `${who} a répondu à votre proposition.`,
          data,
        });
        return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
      }
      if (!(await isKioskOf(text(r.salonId), auth.uid))) {
        return json(origin, { error: "forbidden" }, 403);
      }
      const content =
        status === "confirmed"
          ? { title: "Rendez-vous confirmé ✅", body: "Ton coiffeur a confirmé ton créneau." }
          : status === "refused"
            ? { title: "Rendez-vous refusé", body: text(r.refusedReason) || "Le créneau n'est pas disponible." }
            : status === "proposed"
              ? { title: "Nouveau créneau proposé", body: "Ton coiffeur te propose un autre horaire." }
              : null;
      if (!content) return json(origin, { ok: true, delivered: false, channel: "none" });
      const cSnap = await adminDb.collection("customers").doc(text(r.customerId)).get();
      const c = cSnap.data() ?? {};
      if (c.pushEnabled === false) return json(origin, { ok: true, delivered: false, channel: "none" });
      const out = await sendToTokenSafe(text(c.pushToken), { ...content, data });
      return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
    }

    // homeRequest / homeRequestUpdate
    const rSnap = await adminDb.collection("homeServiceRequests").doc(b.requestId).get();
    if (!rSnap.exists) return json(origin, { error: "not_found" }, 404);
    const r = rSnap.data() ?? {};

    if (b.kind === "homeRequestUpdate") {
      if (!(await isKioskOf(text(r.salonId), auth.uid))) {
        return json(origin, { error: "forbidden" }, 403);
      }
      const status = text(r.status);
      const content =
        status === "confirmed"
          ? { title: "🏠 Demande confirmée ✅", body: `${text(r.barberName) || "Ton coiffeur"} viendra à ton adresse.` }
          : status === "proposed"
            ? { title: "🏠 Nouvelle proposition", body: text(r.proposeMessage) || "Le salon te propose une alternative." }
            : status === "refused"
              ? { title: "🏠 Demande refusée", body: text(r.refuseMessage) || "Le salon ne peut pas servir ta demande pour le moment." }
              : status === "completed"
                ? { title: "🏠 Prestation terminée", body: "À très bientôt pour la prochaine coupe !" }
                : null;
      if (!content) return json(origin, { ok: true, delivered: false, channel: "none" });
      const cSnap = await adminDb.collection("customers").doc(text(r.customerId)).get();
      const c = cSnap.data() ?? {};
      if (c.pushEnabled === false) return json(origin, { ok: true, delivered: false, channel: "none" });
      const out = await sendToTokenSafe(text(c.pushToken), {
        ...content,
        data: { type: "homeRequest", requestId: b.requestId },
      });
      return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
    }

    if (r.customerId !== auth.uid) return json(origin, { error: "forbidden" }, 403);
    const who = text(r.customerName) || text(r.customerPhone) || "Un client";
    const out = await sendToTokenSafe(await salonToken(text(r.salonId)), {
      title: "🏠 Nouvelle demande à domicile",
      body: `${who} demande ${text(r.barberName) || "un coiffeur"}.`,
      data: { type: "homeRequest", requestId: b.requestId },
    });
    return json(origin, { ok: true, delivered: out.ok, channel: out.channel });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("notify", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
