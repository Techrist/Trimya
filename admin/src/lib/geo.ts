import "server-only";

/**
 * Géographie des salons : géocodage MapTiler (clé côté serveur), score de
 * classement et lien d'itinéraire. Logique pure là où c'est possible.
 */

export interface GeoPlace {
  label: string;
  lat: number;
  lng: number;
  city: string;
  postalCode: string;
  country: string;
}

/**
 * Note « bayésienne » : on tire la moyenne d'un salon vers une moyenne
 * générale tant qu'il a peu d'avis, pour qu'un seul avis à 5★ ne passe pas
 * devant un salon à 4,8★ sur 60 avis. m = poids de la moyenne générale.
 */
export function bayesScore(ratingSum: number, ratingCount: number, prior = 4, m = 3): number {
  return (ratingSum + prior * m) / (ratingCount + m);
}

export function validCoords(lat: unknown, lng: unknown): boolean {
  return (
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lng) <= 180 &&
    !(lat === 0 && lng === 0)
  );
}

type MtFeature = {
  place_name?: string;
  text?: string;
  center?: [number, number];
  place_type?: string[];
  context?: { id?: string; text?: string; country_code?: string }[];
};

/** Transforme une réponse MapTiler (GeoJSON) en lieux simples. */
export function parseMaptilerFeatures(features: MtFeature[]): GeoPlace[] {
  const out: GeoPlace[] = [];
  for (const f of features) {
    const c = f.center;
    if (!c || !validCoords(c[1], c[0])) continue;
    const ctx = f.context ?? [];
    const pick = (prefixes: string[]) =>
      ctx.find((x) => prefixes.some((p) => (x.id ?? "").startsWith(p)))?.text ?? "";
    const own = (f.place_type ?? []).some((t) =>
      ["municipality", "place", "locality", "joint_municipality"].includes(t),
    )
      ? (f.text ?? "")
      : "";
    out.push({
      label: f.place_name ?? f.text ?? "",
      lat: c[1],
      lng: c[0],
      city: own || pick(["municipality", "place", "locality", "joint_municipality", "county"]),
      postalCode: pick(["postal_code"]),
      country: (ctx.find((x) => (x.id ?? "").startsWith("country"))?.country_code ?? "").toUpperCase(),
    });
  }
  return out;
}

export async function geocode(query: string, language = "fr"): Promise<GeoPlace[]> {
  const key = process.env.MAPTILER_KEY || process.env.NEXT_PUBLIC_MAPTILER_KEY;
  if (!key) throw new Error("maptiler_not_configured");
  const url =
    `https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json` +
    `?key=${encodeURIComponent(key)}&limit=5&language=${language}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`maptiler_${res.status}`);
  const data = (await res.json()) as { features?: MtFeature[] };
  return parseMaptilerFeatures(data.features ?? []);
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for") ?? "";
  return fwd.split(",")[0]?.trim() || "unknown";
}
