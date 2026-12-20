import type { MetadataRoute } from "next";
import { LOCALES, ROUTE_KEYS, path, type Locale, type RouteKey } from "@/i18n/routes";
import { BLOG_POSTS } from "@/lib/blog";
import { SHOW_PRICES } from "@/lib/site-plans";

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
  proGuide: { changeFrequency: "monthly", priority: 0.8 },
  blog: { changeFrequency: "weekly", priority: 0.6 },
  blogScanQr: { changeFrequency: "yearly", priority: 0.6 },
  blogPaperVsDigital: { changeFrequency: "yearly", priority: 0.6 },
  blogWalkInLoyalty: { changeFrequency: "yearly", priority: 0.6 },
  blogClientBenefits: { changeFrequency: "yearly", priority: 0.6 },
  blogSoftwareCost: { changeFrequency: "yearly", priority: 0.6 },
};

const url = (p: string) => (p === "/" ? BASE : `${BASE}${p}`);

/** Sitemap vidéo (balises video:video) pour les articles qui ont une vidéo. */
function videosFor(key: RouteKey, locale: Locale) {
  const post = BLOG_POSTS.find((p) => p.key === key);
  const v = post?.video;
  if (!post || !v) return {};
  return {
    lastModified: post.published,
    videos: [
      {
        title: v.title[locale],
        description: v.description[locale],
        thumbnail_loc: url(post.cover),
        content_loc: url(v.src),
        duration: v.seconds,
        publication_date: post.published,
        family_friendly: "yes" as const,
        requires_subscription: "no" as const,
        live: "no" as const,
        uploader: { info: BASE, content: "Trimya" },
      },
    ],
  };
}

/**
 * /sitemap.xml : chaque page dans chaque langue, avec ses équivalents. Pas de
 * date de modification : l'heure du build n'informe pas les moteurs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTE_KEYS.filter((key) => SHOW_PRICES || key !== "blogSoftwareCost").flatMap((key) =>
    LOCALES.map((locale) => ({
      url: url(path(key, locale)),
      ...SETTINGS[key],
      ...videosFor(key, locale),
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
