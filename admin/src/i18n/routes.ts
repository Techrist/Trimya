/**
 * Langues du site public et adresse de chaque page dans chacune.
 * Le français garde ses adresses d'origine ; l'anglais vit sous /en, avec des
 * adresses traduites. Toute nouvelle page publique se déclare ici : le menu,
 * le sélecteur de langue, les balises hreflang et le sitemap en découlent.
 */
export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const ROUTES = {
  home: { fr: "/", en: "/en" },
  clients: { fr: "/clients", en: "/en/clients" },
  salons: { fr: "/salons", en: "/en/salons" },
  map: { fr: "/carte", en: "/en/map" },
  chains: { fr: "/proprietaires", en: "/en/chains" },
  pricing: { fr: "/tarifs", en: "/en/pricing" },
  faq: { fr: "/faq", en: "/en/faq" },
  contact: { fr: "/contact", en: "/en/contact" },
  privacy: { fr: "/privacy", en: "/en/privacy-policy" },
  terms: { fr: "/cgu", en: "/en/terms" },
  proTerms: { fr: "/cgu-pro", en: "/en/pro-terms" },
  proGuide: { fr: "/guide-pro", en: "/en/pro-guide" },
  blog: { fr: "/blog", en: "/en/blog" },
  blogScanQr: {
    fr: "/blog/scanner-qr-code-client-fidelite-coiffeur",
    en: "/en/blog/scan-client-qr-code-barber-loyalty",
  },
  blogPaperVsDigital: {
    fr: "/blog/carte-fidelite-papier-ou-digitale-coiffeur",
    en: "/en/blog/digital-vs-paper-loyalty-card-barbershop",
  },
  blogWalkInLoyalty: {
    fr: "/blog/programme-fidelite-salon-coiffure-sans-rendez-vous",
    en: "/en/blog/barbershop-loyalty-program-walk-ins-no-appointments",
  },
  blogClientBenefits: {
    fr: "/blog/carte-fidelite-coiffeur-telephone-avantages-client",
    en: "/en/blog/barber-loyalty-card-phone-client-benefits",
  },
  blogSoftwareCost: {
    fr: "/blog/cout-logiciel-gestion-salon-coiffure-fcfa",
    en: "/en/blog/hair-salon-software-cost-fcfa",
  },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;
export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[];

export const path = (key: RouteKey, locale: Locale): string => ROUTES[key][locale];

export const localeOf = (pathname: string): Locale =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";

/** Adresse équivalente dans l'autre langue (accueil si la page est inconnue). */
export function translatedPath(pathname: string, target: Locale): string {
  const source = localeOf(pathname);
  const key = ROUTE_KEYS.find((k) => ROUTES[k][source] === pathname);
  return path(key ?? "home", target);
}
