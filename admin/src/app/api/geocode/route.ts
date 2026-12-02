import { NextRequest } from "next/server";
import { handleOptions } from "@/lib/cors";
import { json } from "@/lib/http";
import { logServerError } from "@/lib/api-errors";
import { consumeLimit, RateLimitError } from "@/lib/rate-limit";
import { clientIp, geocode } from "@/lib/geo";

/**
 * GET /api/geocode?q=… — transforme une adresse, une ville ou un code postal
 * en coordonnées. Public (le visiteur de la carte n'a pas de compte) mais
 * limité par IP ; la clé MapTiler reste côté serveur. Rien n'est stocké.
 */
export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}

export async function GET(req: NextRequest) {
  const origin = req.headers.get("origin");
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 120);
  if (q.length < 2) return json(origin, { error: "query_too_short" }, 400);
  const lang = req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
  try {
    await consumeLimit(`geocode:${clientIp(req)}`, 40, 10 * 60 * 1000);
    const places = await geocode(q, lang);
    return json(origin, { places });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return json(origin, { error: "rate_limited", retryAfterSeconds: e.retryAfterSeconds }, 429);
    }
    if (e instanceof Error && e.message === "maptiler_not_configured") {
      return json(origin, { error: "maps_not_configured" }, 503);
    }
    logServerError("geocode", e);
    return json(origin, { error: "internal_error" }, 500);
  }
}
