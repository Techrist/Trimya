import { path, type Locale, type RouteKey } from "@/i18n/routes";

/**
 * Articles du blog, du plus récent au plus ancien. Chaque article est une
 * page déclarée dans `i18n/routes.ts` (adresse traduite par langue) et a sa
 * vue dans `views/blog/`.
 */
export interface BlogPost {
  key: RouteKey;
  /** Date et heure de publication, avec fuseau (ISO 8601, heure du Cameroun). */
  published: string;
  /** Image d'aperçu (portrait 9:16). Sert aussi de miniature à la vidéo. */
  cover: string;
  /** Cadrage de la miniature (valeur CSS object-position), centré par défaut. */
  coverPosition?: string;
  video?: BlogVideo;
  copy: Record<Locale, { title: string; excerpt: string; tag: string; readingMinutes: number }>;
}

/**
 * Vidéo d'un article. Ces informations alimentent le VideoObject (JSON-LD) et
 * le sitemap vidéo, qui permettent à Google d'indexer la vidéo.
 */
export interface BlogVideo {
  src: string;
  /** Durée en secondes. */
  seconds: number;
  width: number;
  height: number;
  /** Langue de la voix off. */
  language: Locale;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  /** Transcription de la voix off (dans la langue de la vidéo). */
  transcript: string;
  /** Publication de la même vidéo sur TikTok (adresse sans paramètres de suivi). */
  tiktokUrl?: string;
  /** Moments clés (Clip), en secondes. */
  clips: { start: number; end: number; name: Record<Locale, string> }[];
}

/** Compte TikTok officiel de Trimya. */
export const TIKTOK_PROFILE = "https://www.tiktok.com/@trimya.app";

export const BLOG_POSTS: BlogPost[] = [
  {
    key: "blogPaperVsDigital",
    published: "2026-12-20T12:20:00+01:00",
    cover: "/images/carte-papier-ou-digitale.webp",
    copy: {
      fr: {
        tag: "Guide",
        title: "Carte de fidélité coiffeur digitale ou en papier ?",
        excerpt:
          "Perte, fraude, suivi des clients : le comparatif honnête entre carton et QR code sur téléphone, et quand le papier suffit encore.",
        readingMinutes: 5,
      },
      en: {
        tag: "Guide",
        title: "Digital vs paper punch card for your barbershop",
        excerpt:
          "Lost cards, fraud, customer follow-up: an honest comparison of paper punch cards and QR codes on the phone, and when paper is still enough.",
        readingMinutes: 5,
      },
    },
  },
  {
    key: "blogWalkInLoyalty",
    published: "2026-12-17T17:00:00+01:00",
    cover: "/images/salons-pro.webp",
    copy: {
      fr: {
        tag: "Guide",
        title: "Programme de fidélité pour salon de coiffure sans rendez-vous",
        excerpt:
          "Comment fidéliser les clients d'un salon où l'on entre sans réserver : 5 critères, la bonne récompense, une carte QR sur téléphone et une mise en place en 4 étapes.",
        readingMinutes: 5,
      },
      en: {
        tag: "Guide",
        title: "Loyalty program for walk-in barbershops (no appointments needed)",
        excerpt:
          "How to build loyalty in a barbershop where customers just walk in: 5 criteria, the right reward, a QR card on the phone and a 4-step setup.",
        readingMinutes: 5,
      },
    },
  },
  {
    key: "blogClientBenefits",
    published: "2026-12-17T10:00:00+01:00",
    cover: "/images/appel.webp",
    coverPosition: "85% 50%",
    copy: {
      fr: {
        tag: "Pour les clients",
        title: "Carte de fidélité coiffeur sur téléphone : 6 avantages pour le client",
        excerpt:
          "Une carte QR qui ne se perd plus, une coupe offerte qui se débloque toute seule, moins d'attente, des coiffeurs notés, une app gratuite et des données privées. Les 6 avantages de Trimya pour toi, le client.",
        readingMinutes: 4,
      },
      en: {
        tag: "For clients",
        title: "Barber loyalty card on your phone: 6 benefits for the client",
        excerpt:
          "A QR card you can't lose, a free haircut that unlocks by itself, less waiting, rated barbers, a free app and private data. The 6 benefits of Trimya for you, the client.",
        readingMinutes: 4,
      },
    },
  },
  {
    key: "blogSoftwareCost",
    published: "2026-12-16T10:00:00+01:00",
    cover: "/images/salon.webp",
    copy: {
      fr: {
        tag: "Guide",
        title: "Logiciel de salon de coiffure : quel prix en FCFA ?",
        excerpt:
          "Ce qui fait varier le prix d'un logiciel de gestion de salon, les trois familles de solutions, les tarifs de Trimya en FCFA et un calcul simple pour savoir si l'abonnement est rentable.",
        readingMinutes: 5,
      },
      en: {
        tag: "Guide",
        title: "Hair salon software: how much does it cost in FCFA?",
        excerpt:
          "What sets the price of salon management software, the three families of tools, Trimya's rates in FCFA and a simple calculation to see if a subscription pays for itself.",
        readingMinutes: 5,
      },
    },
  },
  {
    key: "blogScanQr",
    published: "2026-12-11T10:00:00+01:00",
    cover: "/blog/scanner-qr-code-fidelite.jpg",
    video: {
      src: "/blog/scanner-qr-code-fidelite.mp4",
      seconds: 25,
      width: 720,
      height: 1280,
      language: "fr",
      tiktokUrl: "https://www.tiktok.com/@trimya.app/video/7718041670624840961",
      title: {
        fr: "Démo Trimya Pro : scanner le QR code d'un client après sa coupe",
        en: "Trimya Pro demo: scanning a client's QR code after a haircut",
      },
      description: {
        fr: "En 25 secondes, avec les vraies captures de l'app : le client ouvre son QR code Trimya, le coiffeur le scanne avec Trimya Pro, choisit le coiffeur, saisit le prix et valide la coupe. À 4 coupes payées, la 5ᵉ est offerte automatiquement.",
        en: "In 25 seconds, with real app screens: the client opens their Trimya QR code, the barber scans it with Trimya Pro, picks the barber, enters the price and records the cut. After 4 paid cuts, the 5th is free automatically.",
      },
      transcript:
        "Ton coiffeur compte encore tes coupes sur un carnet ? Avec Trimya, fini le papier. Regarde. Ton client ouvre son QR code Trimya. Le coiffeur le scanne… Et hop ! Le client est reconnu. Tu choisis le coiffeur, tu valides la coupe. Quatre coupes ? La cinquième est offerte ! Trimya. La fidélité, en un scan.",
      clips: [
        { start: 0, end: 6, name: { fr: "Le problème du carnet de fidélité papier", en: "The problem with paper loyalty cards" } },
        { start: 6, end: 9, name: { fr: "Étape 1 : le client ouvre son QR code", en: "Step 1: the client opens their QR code" } },
        { start: 9, end: 12, name: { fr: "Étape 2 : le coiffeur scanne le QR code", en: "Step 2: the barber scans the QR code" } },
        { start: 12, end: 15, name: { fr: "Étape 3 : choisir le coiffeur", en: "Step 3: pick the barber" } },
        { start: 15, end: 19, name: { fr: "Étape 4 : saisir le prix et valider la coupe", en: "Step 4: enter the price and record the cut" } },
        { start: 19, end: 22, name: { fr: "4 coupes = la 5ᵉ offerte", en: "4 cuts = the 5th is free" } },
        { start: 22, end: 25, name: { fr: "Trimya, la fidélité en un scan", en: "Trimya, loyalty in one scan" } },
      ],
    },
    copy: {
      fr: {
        tag: "Guide vidéo",
        title: "Scanner le QR code d'un client après sa coupe\u00a0: le guide en 4 étapes",
        excerpt:
          "Le client montre son QR code, le coiffeur le scanne, choisit qui a fait la coupe et valide. À la 4ᵉ coupe, la récompense se débloque toute seule. On te montre tout en 25 secondes.",
        readingMinutes: 4,
      },
      en: {
        tag: "Video guide",
        title: "Scanning a client's QR code after a haircut: the 4-step guide",
        excerpt:
          "The client shows their QR code, the barber scans it, picks who did the cut and records it. On the 4th cut, the reward unlocks by itself. See it all in 25 seconds.",
        readingMinutes: 4,
      },
    },
  },
];

export const postHref = (post: BlogPost, locale: Locale) => path(post.key, locale);

export function formatDate(iso: string, locale: Locale) {
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
