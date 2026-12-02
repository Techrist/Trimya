import { NextRequest, NextResponse } from "next/server";
import { distanceBetween, geohashQueryBounds } from "geofire-common";
import { adminDb } from "@/lib/firebase-admin";
import { logServerError } from "@/lib/api-errors";
import { handleOptions, withCors } from "@/lib/cors";
import { json } from "@/lib/http";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { bayesScore, clientIp, validCoords } from "@/lib/geo";

/**
 * GET /api/salons/nearby?lat=&lng=&r=<km> — salons visibles sur la carte,
 * triés par distance (champ `distanceKm`) avec une note pondérée (`score`).
 * Public, sans compte : la réponse ne contient que des champs publics.
 * Mise en cache courte côté CDN pour limiter les lectures Firestore.
 */
export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}

export async function GET(req: NextRequest) {
  const origin = req.headers.get("origin");
  const sp = req.nextUrl.searchParams;
  const lat = Number(sp.get("lat"));
  const lng = Number(sp.get("lng"));
  const radiusKm = Math.min(Math.max(Number(sp.get("r")) || 25, 1), 200);
  if (!validCoords(lat, lng)) return json(origin, { error: "invalid_coords" }, 400);

  try {
    await consumeLimit(`nearby:${clientIp(req)}`, 120, 10 * 60 * 1000);

    const center: [number, number] = [lat, lng];
    const bounds = geohashQueryBounds(center, radiusKm * 1000);
    const snaps = await Promise.all(
      bounds.map(([start, end]) =>
        adminDb
          .collection("salons")
          .orderBy("location.geohash")
          .startAt(start)
          .endAt(end)
          .limit(200)
          .get(),
      ),
    );

    const now = Date.now();
    const seen = new Set<string>();
    const salons: Record<string, unknown>[] = [];
    for (const snap of snaps) {
      for (const d of snap.docs) {
        if (seen.has(d.id)) continue;
        seen.add(d.id);
        const s = d.data();
        const loc = s.location as { lat?: number; lng?: number; address?: string; city?: string } | undefined;
        if (!loc || !validCoords(loc.lat, loc.lng)) continue;
        if (s.publicListing === false || s.disabledAt) continue;
        const distanceKm = distanceBetween(center, [loc.lat as number, loc.lng as number]);
        if (distanceKm > radiusKm) continue;
        const count = Number(s.ratingCount ?? 0);
        const sum = Number(s.ratingSum ?? 0);
        salons.push({
          id: d.id,
          name: String(s.name ?? ""),
          address: loc.address ?? "",
          city: loc.city ?? s.city ?? "",
          lat: loc.lat,
          lng: loc.lng,
          distanceKm: Math.round(distanceKm * 10) / 10,
          rating: count > 0 ? Math.round((sum / count) * 10) / 10 : null,
          ratingCount: count,
          score: Math.round(bayesScore(sum, count) * 100) / 100,
          offers: (Array.isArray(s.activeOffers) ? s.activeOffers : [])
            .filter((o: { endsAt?: number; startsAt?: number }) => Number(o.endsAt) > now && Number(o.startsAt) <= now)
            .slice(0, 2)
            .map((o: { title?: string }) => String(o.title ?? "")),
          sponsored: typeof s.sponsoredUntil === "number" && s.sponsoredUntil > now,
        });
      }
    }

    // Sponsorisés en tête (badge visible), puis meilleure note pondérée,
    // puis proximité.
    salons.sort((a, b) => {
      const sa = a.sponsored ? 1 : 0;
      const sb = b.sponsored ? 1 : 0;
      if (sa !== sb) return sb - sa;
      if (a.score !== b.score) return (b.score as number) - (a.score as number);
      return (a.distanceKm as number) - (b.distanceKm as number);
    });

    const res = NextResponse.json({ salons: salons.slice(0, 100) });
    res.headers.set("Cache-Control", "public, s-maxage=120, stale-while-revalidate=600");
    return withCors(res, origin);
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    logServerError("salons/nearby", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
