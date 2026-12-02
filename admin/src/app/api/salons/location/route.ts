import { NextRequest } from "next/server";
import { z } from "zod";
import { geohashForLocation } from "geofire-common";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions } from "@/lib/cors";
import { json, requireUid } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { validCoords } from "@/lib/geo";

/**
 * POST /api/salons/location — le salon (kiosque) ou son propriétaire fixe sa
 * position et choisit d'apparaître ou non sur la carte publique.
 * Écriture serveur uniquement : le geohash est calculé ici et `location` est
 * interdit en écriture directe dans les règles Firestore.
 */
const Body = z.object({
  salonId: z.string().min(1).max(128),
  lat: z.number(),
  lng: z.number(),
  address: z.string().trim().min(3).max(200),
  city: z.string().trim().max(80).optional(),
  postalCode: z.string().trim().max(20).optional(),
  country: z.string().trim().max(3).optional(),
  publicListing: z.boolean().optional(),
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
  if (!parsed.success || !validCoords(parsed.data.lat, parsed.data.lng)) {
    return json(origin, { error: "invalid_payload" }, 400);
  }
  const b = parsed.data;

  try {
    await consumeLimit(`salonloc:${auth.uid}`, 30, 60 * 60 * 1000);
    const ref = adminDb.collection("salons").doc(b.salonId);
    const snap = await ref.get();
    if (!snap.exists) return json(origin, { error: "not_found" }, 404);
    const s = snap.data() ?? {};
    const kiosks = Array.isArray(s.kioskUserIds) ? s.kioskUserIds : [];
    if (!kiosks.includes(auth.uid) && s.ownerId !== auth.uid) {
      return json(origin, { error: "forbidden" }, 403);
    }

    const now = Date.now();
    const patch: Record<string, unknown> = {
      location: {
        lat: b.lat,
        lng: b.lng,
        geohash: geohashForLocation([b.lat, b.lng], 9),
        address: b.address,
        city: b.city ?? "",
        postalCode: b.postalCode ?? "",
        country: (b.country ?? "").toUpperCase(),
        updatedAt: now,
      },
    };
    if (b.city) patch.city = b.city;
    // Premier enregistrement : le salon apparaît sur la carte par défaut.
    // Ensuite on respecte son choix.
    if (typeof b.publicListing === "boolean") patch.publicListing = b.publicListing;
    else if (typeof s.publicListing !== "boolean") patch.publicListing = true;

    await ref.update(patch);
    return json(origin, { ok: true, publicListing: patch.publicListing ?? s.publicListing });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("salons/location", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
