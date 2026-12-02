import type { MetadataRoute } from "next";
import { LOCALES, ROUTE_KEYS, path, type RouteKey } from "@/i18n/routes";

const BASE = "https://www.trimya.app";

const SETTINGS: Record<RouteKey, { changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }> = {
  home: { changeFrequency: "monthly", priority: 1 },
  clients: { changeFrequency: "monthly", priority: 0.9 },
  salons: { changeFrequency: "monthly", priority: 0.9 },
  map: { changeFrequency: "weekly", priority: 0.8 },
  chains: { changeFrequency: "monthly", priority: 0.8 },
  pricing: { changeFrequency: "monthly", priority: 0.9 },
  faq: { changeFrequency: "monthly", priority: 0.8 },
  contact: { changeFrequency: "yearly", priority: 0.7 },
  privacy: { changeFrequency: "yearly", priority: 0.3 },
  terms: { changeFrequency: "yearly", priority: 0.3 },
  proTerms: { changeFrequency: "yearly", priority: 0.3 },
};

const url = (p: string) => (p === "/" ? BASE : `${BASE}${p}`);

/**
 * /sitemap.xml : chaque page dans chaque langue, avec ses équivalents. Pas de
 * date de modification : l'heure du build n'informe pas les moteurs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTE_KEYS.flatMap((key) =>
    LOCALES.map((locale) => ({
      url: url(path(key, locale)),
      ...SETTINGS[key],
      alternates: {
        languages: {
          fr: url(path(key, "fr")),
          en: url(path(key, "en")),
          "x-default": url(path(key, "fr")),
        },
      },
    })),
  );
}
