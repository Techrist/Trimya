import { SHOW_PRICES, plansFor } from "./site-plans";
import { path, type Locale } from "@/i18n/routes";
import type { FaqItem } from "./faq";
import { TIKTOK_PROFILE, type BlogVideo } from "./blog";

/**
 * Données structurées schema.org (JSON-LD) du site public.
 *
 * Elles servent à deux publics : Google (résultats enrichis) et les
 * assistants IA (ChatGPT, Gemini, Perplexity, Claude), qui s'appuient sur ces
 * faits explicites pour répondre sans deviner. N'y figure donc que ce qui
 * est vrai aujourd'hui, et tous les prix viennent de `site-plans.ts`.
 */

export const SITE_URL = "https://www.trimya.app";
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const CLIENT_APP_ID = `${SITE_URL}/#trimya`;
const PRO_APP_ID = `${SITE_URL}/#trimya-pro`;

/** Balise <script type="application/ld+json"> (le « < » est échappé). */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Fil d'Ariane : la page courante est le dernier élément. */
export function breadcrumbList(
  items: { name: string; path: string }[],
  locale: Locale = "fr",
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: locale === "fr" ? "Accueil" : "Home", path: path("home", locale) },
      ...items,
    ].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** FAQPage : même contenu que la page /faq visible. */
export function faqPage(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Un « Offer » par plan tarifaire, en FCFA (code ISO XAF). */
function planOffers(locale: Locale) {
  return plansFor(locale)
    .filter((plan) => SHOW_PRICES || plan.price === 0)
    .map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: `${plan.description}. ${plan.audience}.`,
    category: plan.audience,
    price: String(plan.price),
    priceCurrency: "XAF",
    url: `${SITE_URL}${path("pricing", locale)}`,
  }));
}

/** Textes du graphe dans chaque langue. */
const GRAPH = {
  fr: {
    org: "Trimya édite une application de carte de fidélité digitale et un logiciel de gestion pour les salons de coiffure et les barbiers en Afrique.",
    cameroon: "Cameroun",
    africa: "Afrique",
    clientAlt: "Trimya carte de fidélité coiffeur",
    proAlt: "Logiciel de gestion de salon de coiffure Trimya Pro",
    free: "Gratuit pour les clients",
    knows: [
          "carte de fidélité pour salon de coiffure",
          "gestion de salon de coiffure",
          "fidélisation des clients de coiffeurs et barbiers",
          "réservation en ligne pour salon de coiffure",
        ],
    clientDesc:
          "Application de carte de fidélité digitale pour les clients de salons de coiffure et de barbiers : carte par QR code, coupe offerte automatique, réservation en ligne, file d'attente, messagerie avec le salon.",
    clientAudience: "Clients de salons de coiffure et de barbiers",
    clientFeatures: [
          "Carte de fidélité par QR code",
          "Coupe offerte automatique (4 coupes payées, la 5ᵉ offerte par défaut)",
          "Notification quand la coupe offerte est disponible",
          "Réservation de créneaux en ligne",
          "File d'attente « Je suis en route »",
          "Messagerie avec le salon",
          "Notation des coiffeurs",
          "Coupe à domicile",
          "Abonnement coupes illimitées selon le plan du salon",
        ],
    proDesc:
          "Logiciel de gestion pour salons de coiffure, barbiers et chaînes de salons : scan de cartes de fidélité par QR code, fiches clients, équipe, réservations, statistiques et gestion multi-salons.",
    proAudience: "Salons de coiffure, barbiers et chaînes de salons",
    proFeatures: [
          "Scanner QR de cartes de fidélité",
          "Fiches clients avec historique, notes privées et clients VIP",
          "Gestion de l'équipe et statistiques par coiffeur",
          "Réservations en ligne",
          "Messagerie client et modèles de messages",
          "Notifications ciblées aux clients",
          "File d'attente « Je suis en route »",
          "Horaires d'ouverture et statistiques de revenus",
          "Abonnement coupes illimitées pour les clients",
          "Gestion multi-salons avec tableau de bord consolidé",
          "Carte de fidélité partagée entre les salons d'une chaîne",
          "Transfert de coiffeurs entre salons",
        ],
  },
  en: {
    org: "Trimya publishes a digital loyalty card app and management software for barbershops and hair salons in Africa.",
    cameroon: "Cameroon",
    africa: "Africa",
    clientAlt: "Trimya barber loyalty card",
    proAlt: "Trimya Pro salon management software",
    free: "Free for clients",
    knows: ["salon loyalty cards", "salon management", "client loyalty for barbers", "online salon booking"],
    clientDesc: "Digital loyalty card app for barbershop and hair salon clients: QR code card, automatic free haircut, online booking, queue and messaging with the salon.",
    clientAudience: "Barbershop and hair salon clients",
    clientFeatures: ["QR code loyalty card", "Automatic free haircut (pay for 4, 5th free by default)", "Notification when the free haircut is available", "Online slot booking", "“On my way” queue", "Messaging with the salon", "Barber ratings", "At-home haircuts", "Unlimited haircut subscription, depending on the salon's plan"],
    proDesc: "Management software for barbershops, hair salons and salon chains: QR loyalty card scanning, client profiles, team, bookings, statistics and multi-salon management.",
    proAudience: "Barbershops, hair salons and salon chains",
    proFeatures: ["QR loyalty card scanner", "Client profiles with history, private notes and VIP clients", "Team management and stats per barber", "Online booking", "Client messaging and message templates", "Targeted client notifications", "“On my way” queue", "Opening hours and revenue statistics", "Unlimited haircut subscription for clients", "Multi-salon management with a consolidated dashboard", "Loyalty card shared between the salons of a chain", "Barber transfers between salons"],
  },
};

/** Graphe de la page d'accueil : organisation, site et les deux apps. */
export function siteGraph(locale: Locale = "fr") {
  const t = GRAPH[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Trimya",
        url: SITE_URL,
        logo: `${SITE_URL}/logo-mark.png`,
        sameAs: [TIKTOK_PROFILE],
        email: "contact@trimya.app",
        telephone: "+237692979345",
        description: t.org,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Yaoundé",
          addressCountry: "CM",
        },
        areaServed: [
          { "@type": "Country", name: t.cameroon },
          { "@type": "Continent", name: t.africa },
        ],
        knowsAbout: t.knows,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "contact@trimya.app",
          telephone: "+237692979345",
          availableLanguage: ["French"],
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Trimya",
        inLanguage: ["fr", "en"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "SoftwareApplication",
        "@id": CLIENT_APP_ID,
        name: "Trimya",
        alternateName: t.clientAlt,
        url: "https://app.trimya.app",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web",
        inLanguage: ["fr", "en"],
        description: t.clientDesc,
        audience: {
          "@type": "Audience",
          audienceType: t.clientAudience,
        },
        featureList: t.clientFeatures,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "XAF",
          description: t.free,
        },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "SoftwareApplication",
        "@id": PRO_APP_ID,
        name: "Trimya Pro",
        alternateName: t.proAlt,
        url: "https://pro.trimya.app",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: ["fr", "en"],
        description: t.proDesc,
        audience: {
          "@type": "BusinessAudience",
          audienceType: t.proAudience,
        },
        featureList: t.proFeatures,
        offers: planOffers(locale),
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

// ─── Blog ───────────────────────────────────────────────────

/*
 * Sur les pages du blog, l'organisation et les apps ne sont pas décrites
 * ailleurs dans la page : une simple référence « @id » laisse Google sans type
 * (« Type d'objet non valide pour le champ author »). On les déclare donc avec
 * leur type et leur nom, en gardant le même @id que sur l'accueil.
 */
const ORG_REF = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Trimya",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-mark.png` },
};
const PRO_APP_REF = {
  "@type": "SoftwareApplication",
  "@id": PRO_APP_ID,
  name: "Trimya Pro",
  url: "https://pro.trimya.app",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
};
const CLIENT_APP_REF = {
  "@type": "SoftwareApplication",
  "@id": CLIENT_APP_ID,
  name: "Trimya",
  url: "https://app.trimya.app",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
};

/** Page d'index du blog : le Blog et la liste de ses articles. */
export function blogIndex(
  posts: { url: string; title: string; excerpt: string; published: string; image: string }[],
  locale: Locale,
  name: string,
) {
  const url = `${SITE_URL}${path("blog", locale)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name,
    inLanguage: locale,
    publisher: ORG_REF,
    isPartOf: { "@id": WEBSITE_ID },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: `${SITE_URL}${p.url}`,
      datePublished: p.published,
      image: `${SITE_URL}${p.image}`,
      author: ORG_REF,
    })),
  };
}

/**
 * Article de blog avec vidéo et étapes : BlogPosting, VideoObject (avec la
 * transcription de la voix off) et HowTo, reliés à Trimya Pro.
 */
export function blogPostGraph(a: {
  locale: Locale;
  url: string;
  title: string;
  description: string;
  published: string;
  image: string;
  keywords: string[];
  wordCount: number;
  /** Vidéo de l'article (VideoObject). Absente pour un article sans vidéo. */
  video?: BlogVideo;
  /** Étapes pas à pas (HowTo). Absent pour un article qui n'est pas un tutoriel. */
  howTo?: { name: string; totalTime: string; steps: { name: string; text: string; image?: string }[] };
  /** Applications citées par l'article (Trimya Pro par défaut). */
  about?: "pro" | "client";
}) {
  const url = `${SITE_URL}${a.url}`;
  const abs = (p: string) => `${SITE_URL}${p}`;
  const videoId = `${url}#video`;
  const video = a.video;
  const howTo = a.howTo;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: a.title,
        description: a.description,
        inLanguage: a.locale,
        datePublished: a.published,
        dateModified: a.published,
        image: abs(a.image),
        keywords: a.keywords.join(", "),
        wordCount: a.wordCount,
        author: ORG_REF,
        publisher: ORG_REF,
        isPartOf: { "@id": `${SITE_URL}${path("blog", a.locale)}#blog` },
        about: a.about === "client" ? CLIENT_APP_REF : PRO_APP_REF,
        mentions: [CLIENT_APP_REF, PRO_APP_REF],
        ...(video ? { video: { "@id": videoId } } : {}),
      },
      ...(video
        ? [
            {
              "@type": "VideoObject",
              "@id": videoId,
              name: video.title[a.locale],
              description: video.description[a.locale],
              thumbnailUrl: [abs(a.image)],
              contentUrl: abs(video.src),
              uploadDate: a.published,
              duration: `PT${video.seconds}S`,
              width: video.width,
              height: video.height,
              encodingFormat: "video/mp4",
              inLanguage: video.language,
              isFamilyFriendly: true,
              ...(video.tiktokUrl ? { sameAs: [video.tiktokUrl] } : {}),
              transcript: video.transcript,
              mainEntityOfPage: url,
              publisher: ORG_REF,
              author: ORG_REF,
              about: PRO_APP_REF,
              // Moments clés : Google peut les afficher sous la vidéo dans les résultats.
              hasPart: video.clips.map((c) => ({
                "@type": "Clip",
                name: c.name[a.locale],
                startOffset: c.start,
                endOffset: c.end,
                url: `${url}?t=${c.start}`,
              })),
            },
          ]
        : []),
      ...(howTo
        ? [
            {
              "@type": "HowTo",
              "@id": `${url}#howto`,
              name: howTo.name,
              inLanguage: a.locale,
              totalTime: howTo.totalTime,
              tool: [{ "@type": "HowToTool", name: "Trimya Pro" }],
              ...(video ? { video: { "@id": videoId } } : {}),
              step: howTo.steps.map((st, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                name: st.name,
                text: st.text,
                url: `${url}#etape-${i + 1}`,
                ...(st.image ? { image: abs(st.image) } : {}),
              })),
            },
          ]
        : []),
    ],
  };
}
