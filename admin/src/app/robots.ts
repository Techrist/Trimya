import type { MetadataRoute } from "next";

/**
 * Génère /robots.txt — autorise le crawling, sauf des API routes.
 * L'admin (/login, /dashboard) n'est volontairement pas bloqué ici : Google
 * doit pouvoir l'explorer pour lire son en-tête « noindex » (next.config.ts).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.trimya.app/sitemap.xml",
  };
}
