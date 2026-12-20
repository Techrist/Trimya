import type { Metadata } from "next";
import { path, type Locale, type RouteKey } from "./routes";
import { BLOG_POSTS } from "@/lib/blog";

const SITE = "https://www.trimya.app";

/** Titres (sans « · Trimya ») et descriptions de chaque page. */
const PAGES: Record<RouteKey, Record<Locale, { title?: string; description: string }>> = {
  home: {
    fr: { description: "Application de fidélité pour salons de coiffure et barbiers en Afrique : carte de fidélité digitale par QR code, coupe offerte, réservations et suivi client." },
    en: { description: "Loyalty app for barbershops and hair salons in Africa: digital QR code loyalty card, free haircut reward, online booking and client follow-up." },
  },
  clients: {
    fr: {
      title: "Carte de fidélité coiffeur gratuite sur téléphone",
      description: "Ta carte de fidélité coiffeur sur ton téléphone : 4 coupes payées, la 5ᵉ offerte. Réserve, rejoins la file d'attente ou commande un coiffeur à domicile.",
    },
    en: {
      title: "Free barber loyalty card on your phone",
      description: "Your barber loyalty card on your phone: pay for 4 haircuts, get the 5th free. Book a slot, join the queue or have a barber come to your home.",
    },
  },
  salons: {
    fr: {
      title: "Logiciel de gestion de salon de coiffure et barbier",
      description: "Trimya Pro, logiciel de salon de coiffure conçu pour l'Afrique : fidélité par QR code et fiches clients. Réservations avec le plan Pro.",
    },
    en: {
      title: "Barbershop and hair salon management software",
      description: "Trimya Pro, salon software built for Africa: QR code loyalty and client profiles. Online booking with the Pro plan.",
    },
  },
  chains: {
    fr: {
      title: "Gestion multi-salons pour chaînes de coiffure",
      description: "Trimya Entreprise : pilote tes salons de coiffure depuis un seul compte. Tableau de bord, fidélité partagée, transferts de coiffeurs.",
    },
    en: {
      title: "Multi-location software for salon chains",
      description: "Trimya Enterprise: run all your salons from one account. Dashboard, shared loyalty and barber transfers.",
    },
  },
  pricing: {
    fr: {
      title: "Tarifs du logiciel pour salon de coiffure",
      description: "Les plans Trimya pour salon de coiffure : un plan gratuit pour démarrer, Standard et Pro pour un salon, Entreprise pour les chaînes.",
    },
    en: {
      title: "Salon software pricing",
      description: "Trimya plans for salons: a free plan to get started, Standard and Pro for a single salon, Enterprise for chains.",
    },
  },
  faq: {
    fr: {
      title: "Questions sur la carte de fidélité coiffeur",
      description: "Réponses sur Trimya : carte de fidélité pour salon de coiffure, tarifs, essai gratuit, activation, paiement et protection des données.",
    },
    en: {
      title: "Barber loyalty card: frequent questions",
      description: "Answers about Trimya: salon loyalty cards, pricing, free trial, activating your salon, payment and data protection.",
    },
  },
  map: {
    fr: {
      title: "Trouver un salon de coiffure près de chez toi",
      description: "Carte des salons de coiffure et barbiers Trimya, classés par avis de clients. Cherche une ville ou utilise ta position, puis lance l'itinéraire.",
    },
    en: {
      title: "Find a barbershop or hair salon near you",
      description: "Map of Trimya barbershops and hair salons, ranked by customer reviews. Search a city or use your location, then start directions.",
    },
  },
  contact: {
    fr: {
      title: "Contact et démo pour salons de coiffure",
      description: "Contacte l'équipe Trimya pour une démo du logiciel de gestion et de la carte de fidélité pour ton salon de coiffure ou ta chaîne de salons.",
    },
    en: {
      title: "Contact us for a salon demo",
      description: "Contact the Trimya team for a demo of the management software and loyalty card for your barbershop, hair salon or salon chain.",
    },
  },
  privacy: {
    fr: { title: "Politique de confidentialité", description: "Comment Trimya collecte, utilise et protège vos données personnelles : e-mail, prénom, historique de coupes, hébergement en Europe." },
    en: { title: "Privacy Policy", description: "How Trimya collects, uses and protects your personal data: email, first name, haircut history and hosting in Europe." },
  },
  terms: {
    fr: { title: "CGU Client", description: "Conditions Générales d'Utilisation de l'application Trimya pour les clients des salons de coiffure : compte, QR code, fidélité et données." },
    en: { title: "Client Terms of Use", description: "Terms of Use of the Trimya app for salon clients: account, QR code, loyalty rewards and personal data." },
  },
  blog: {
    fr: {
      title: "Blog : fidélité et gestion de salon de coiffure",
      description: "Conseils, guides et nouveautés Trimya pour les salons de coiffure et barbiers : fidéliser ses clients, gérer son salon et utiliser la carte de fidélité QR code.",
    },
    en: {
      title: "Blog: loyalty and salon management",
      description: "Tips, guides and Trimya news for barbershops and hair salons: keeping clients coming back, running your salon and using the QR code loyalty card.",
    },
  },
  blogScanQr: {
    fr: {
      title: "Scanner le QR code d'un client : 4 étapes",
      description: "Guide vidéo : comment le coiffeur scanne le QR code du client avec Trimya Pro, choisit le coiffeur, valide la coupe et débloque la 5ᵉ coupe offerte.",
    },
    en: {
      title: "Scan a client's QR code: 4 steps",
      description: "Video guide: how the barber scans the client's QR code with Trimya Pro, picks the barber, records the haircut and unlocks the free 5th cut.",
    },
  },
  blogPaperVsDigital: {
    fr: {
      title: "Carte de fidélité coiffeur digitale ou en papier ?",
      description: "Perte, fraude, suivi des clients : le comparatif honnête entre carton et QR code sur téléphone, et quand le papier suffit encore.",
    },
    en: {
      title: "Digital vs paper punch card for your barbershop",
      description: "Lost cards, fraud, customer follow-up: an honest comparison of paper punch cards and QR codes on the phone, and when paper is still enough.",
    },
  },
  blogWalkInLoyalty: {
    fr: {
      title: "Fidélité pour salon de coiffure sans rendez-vous",
      description: "Comment fidéliser les clients d'un salon sans rendez-vous : 5 critères, la bonne récompense, une carte QR sur téléphone, mise en place en 4 étapes.",
    },
    en: {
      title: "Loyalty program for walk-in barbershops",
      description: "How to build loyalty in a barbershop where customers just walk in: 5 criteria, the right reward, a QR card on the phone and a 4-step setup.",
    },
  },
  blogClientBenefits: {
    fr: {
      title: "Carte de fidélité coiffeur sur téléphone : 6 avantages",
      description: "Carte QR jamais perdue, coupe offerte automatique, réservation, notes de coiffeurs, app gratuite, données privées : 6 avantages de Trimya pour le client.",
    },
    en: {
      title: "Barber loyalty card on your phone: 6 benefits",
      description: "A QR card you can't lose, an automatic free haircut, booking, barber ratings, a free app and private data: the 6 benefits of Trimya for salon clients.",
    },
  },
  blogSoftwareCost: {
    fr: {
      title: "Logiciel de salon de coiffure : quel prix en FCFA ?",
      description: "Combien coûte un logiciel de gestion de salon de coiffure en FCFA ? Ce qui fait le prix, 3 familles de solutions, les tarifs de Trimya, un calcul de rentabilité.",
    },
    en: {
      title: "Hair salon software: how much does it cost in FCFA?",
      description: "How much does hair salon management software cost in FCFA? What sets the price, the 3 families of tools, Trimya's rates and a simple payback calculation.",
    },
  },
  proGuide: {
    fr: {
      title: "Guide d'utilisation Trimya Pro pour les salons",
      description: "Guide pas à pas de Trimya Pro avec captures d'écran : scanner un client, valider la coupe offerte, gérer l'équipe, les RDV, les offres et les statistiques.",
    },
    en: {
      title: "Trimya Pro user guide for salons",
      description: "Step-by-step Trimya Pro guide with screenshots: scan a client, validate the free haircut, manage your team, appointments, offers and salon statistics.",
    },
  },
  proTerms: {
    fr: { title: "CGU Pro", description: "Conditions Générales d'Utilisation de Trimya Pro pour les salons et les chaînes." },
    en: { title: "Pro Terms of Use", description: "Terms of Use of Trimya Pro for salons and salon chains: plans, activation, billing, client data and responsibilities." },
  },
};

const HOME_TITLE: Record<Locale, string> = {
  fr: "Trimya | Carte de fidélité pour salons de coiffure",
  en: "Trimya | Loyalty cards for barbershops and salons",
};

const KEYWORDS: Record<Locale, string[]> = {
  fr: ["carte de fidélité coiffeur", "carte de fidélité digitale", "application salon de coiffure", "logiciel de gestion salon de coiffure", "fidélisation client coiffeur", "coupe offerte", "barbier", "QR code fidélité", "réservation coiffeur en ligne", "file d'attente salon de coiffure", "salon de coiffure Cameroun", "salon de coiffure Afrique"],
  en: ["barber loyalty card", "digital loyalty card", "salon app", "barbershop management software", "client loyalty for barbers", "free haircut reward", "barber", "QR code loyalty", "online barber booking", "barbershop queue", "hair salon Cameroon", "hair salon Africa"],
};

const SHARE = {
  fr: { url: "/og-image.jpg", alt: "Trimya : plus jamais de carte papier perdue", locale: "fr_FR", other: "en_US" },
  en: { url: "/og-image-en.jpg", alt: "Trimya: never lose a paper card again", locale: "en_US", other: "fr_FR" },
};

/** Métadonnées communes à toutes les pages d'une langue (layout racine). */
export function siteMetadata(locale: Locale): Metadata {
  return {
    title: { default: HOME_TITLE[locale], template: "%s · Trimya" },
    description: PAGES.home[locale].description,
    keywords: KEYWORDS[locale],
    authors: [{ name: "Trimya" }],
    metadataBase: new URL(SITE),
    // Vérification de propriété Google Search Console.
    verification: { google: "LvJk0ARI485BTT6pDCswmGACB1rfQPIx5vyGo75OfxQ" },
  };
}

/**
 * Métadonnées d'une page : adresse canonique, équivalents par langue
 * (hreflang) et aperçu de partage. Le titre et la description du partage sont
 * repris de ceux de la page par Next.js.
 */
export function pageMetadata(key: RouteKey, locale: Locale): Metadata {
  const { title, description } = PAGES[key][locale];
  const url = path(key, locale);
  const share = SHARE[locale];
  // Un article se partage avec sa propre image ; les autres pages avec l'image du site.
  const post = BLOG_POSTS.find((p) => p.key === key);
  const image = post
    ? { url: post.cover, alt: post.copy[locale].title }
    : { url: share.url, width: 1200, height: 630, alt: share.alt };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: path(key, "fr"),
        en: path(key, "en"),
        "x-default": path(key, "fr"),
      },
    },
    openGraph: {
      url,
      siteName: "Trimya",
      locale: share.locale,
      alternateLocale: [share.other],
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}
