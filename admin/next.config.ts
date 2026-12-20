import type { NextConfig } from "next";

/**
 * Consigne envoyée aux moteurs de recherche : ne pas indexer, ne pas suivre
 * les liens, ne pas garder de copie en cache.
 *
 * On passe par un en-tête HTTP (et non par robots.txt) volontairement : un
 * Disallow empêche Google d'explorer la page, donc de lire la consigne
 * « noindex », et l'URL peut quand même apparaître dans les résultats.
 */
const NOINDEX = {
  key: "X-Robots-Tag",
  value: "noindex, nofollow, noarchive",
};

/**
 * En-têtes de sécurité communs à tout le site (alignés sur ceux de
 * app.trimya.app et pro.trimya.app, voir firebase.json).
 * Pas de CSP complète : Next.js injecte des scripts en ligne et la carte
 * charge des tuiles externes, une CSP stricte les casserait.
 */
const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

/** Interdit l'affichage du site dans l'iframe d'un autre site. */
const NO_FRAMING = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
];

/**
 * /pick-location est intégré en iframe par l'application Pro
 * (SalonLocationEditor) : on autorise uniquement ces origines.
 */
const EMBED_FRAMING = [
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'self' https://pro.trimya.app https://trimya-pro.web.app http://localhost:*",
  },
];

const nextConfig: NextConfig = {
  // Plusieurs layouts racines (une langue du document chacun) : la page 404
  // des adresses inconnues est définie dans app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Tarifs masqués (phase de test, voir SHOW_PRICES) : l'article sur le coût
  // d'un logiciel renvoie provisoirement vers le blog.
  async redirects() {
    return [
      { source: "/blog/cout-logiciel-gestion-salon-coiffure-fcfa", destination: "/blog", permanent: false },
      { source: "/en/blog/hair-salon-software-cost-fcfa", destination: "/en/blog", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Toutes les pages sauf celle intégrée en iframe par l'app Pro.
      { source: "/:path((?!pick-location).*)", headers: NO_FRAMING },
      { source: "/pick-location", headers: EMBED_FRAMING },
      // Hôtes techniques : ils servent le même projet que www.trimya.app
      // (pages publiques comprises) mais ne doivent JAMAIS être indexés.
      // Seul https://www.trimya.app est la version publique.
      {
        source: "/:path*",
        has: [{ type: "host", value: "admin.trimya.app" }],
        headers: [NOINDEX],
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "trimya-admin.vercel.app" }],
        headers: [NOINDEX],
      },
      // Espace d'administration : jamais indexé, quel que soit l'hôte.
      { source: "/login", headers: [NOINDEX] },
      { source: "/dashboard/:path*", headers: [NOINDEX] },
    ];
  },
};

export default nextConfig;
