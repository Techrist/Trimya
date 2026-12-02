import { NextRequest } from "next/server";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";

/**
 * POST /api/reviews — un client note une de ses coupes (1 à 5 étoiles) et
 * peut laisser un commentaire.
 *
 * Pourquoi côté serveur : la note du SALON (moyenne, nombre d'avis) est
 * mise à jour dans la même transaction. Elle servira à classer les salons
 * (marché des salons, carte du site) ; un client ne doit pas pouvoir la
 * fausser en écrivant lui-même sur la fiche du salon.
 *
 * Règles :
 *  - la coupe doit appartenir à l'appelant ;
 *  - un seul avis par coupe (identifiant = cutId) ;
 *  - un avis se modifie pendant 24 h, ensuite il est figé ;
 *  - une coupe se note jusqu'à 8 jours après (la fenêtre proposée par
 *    l'appli est de 7 jours) ;
 *  - le coiffeur n'est PAS obligatoire : un salon sans coiffeur configuré
 *    peut être noté (avant, sans coiffeur, aucune note n'était possible).
 *
 * Salon : `ratingCount` et `ratingSum` (moyenne = somme / nombre).
 */
const EDIT_WINDOW_MS = 24 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 8 * 24 * 60 * 60 * 1000;

const Body = z.object({
  cutId: z.string().min(1).max(128),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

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
  const { cutId, rating } = parsed.data;
  const comment = (parsed.data.comment ?? "").trim().slice(0, 280);

  try {
    await consumeLimit(`review:${auth.uid}`, 30, 60 * 60 * 1000);

    const result = await adminDb.runTransaction(async (tx) => {
      const cutRef = adminDb.collection("cuts").doc(cutId);
      const reviewRef = adminDb.collection("cutReviews").doc(cutId);
      const [cutSnap, reviewSnap] = await Promise.all([tx.get(cutRef), tx.get(reviewRef)]);
      if (!cutSnap.exists) throw new Error("cut_not_found");
      const cut = cutSnap.data() ?? {};
      if (cut.customerId !== auth.uid) throw new Error("forbidden");

      const salonId = String(cut.salonId ?? "");
      const salonRef = adminDb.collection("salons").doc(salonId);
      const salonSnap = salonId ? await tx.get(salonRef) : null;
      const now = Date.now();

      if (reviewSnap.exists) {
        const prev = reviewSnap.data() ?? {};
        if (now - Number(prev.createdAt ?? 0) > EDIT_WINDOW_MS) {
          throw new Error("review_edit_window_passed");
        }
        tx.update(reviewRef, { rating, comment, updatedAt: now });
        if (salonSnap?.exists) {
          tx.update(salonRef, { ratingSum: FieldValue.increment(rating - Number(prev.rating ?? rating)) });
        }
        return { ok: true, created: false };
      }

      if (now - Number(cut.createdAt ?? 0) > RATE_WINDOW_MS) throw new Error("review_too_late");
      tx.set(reviewRef, {
        id: cutId,
        cutId,
        customerId: auth.uid,
        salonId,
        ...(cut.barberId ? { barberId: String(cut.barberId) } : {}),
        ...(cut.barberName ? { barberName: String(cut.barberName) } : {}),
        rating,
        ...(comment ? { comment } : {}),
        createdAt: now,
      });
      if (salonSnap?.exists) {
        tx.update(salonRef, {
          ratingCount: FieldValue.increment(1),
          ratingSum: FieldValue.increment(rating),
        });
      }
      return { ok: true, created: true };
    });

    return json(origin, result);
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    const msg = e instanceof Error ? e.message : "";
    const known: Record<string, number> = {
      cut_not_found: 404,
      forbidden: 403,
      review_edit_window_passed: 409,
      review_too_late: 409,
    };
    if (msg in known) return json(origin, { error: msg }, known[msg]);
    logServerError("reviews", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
