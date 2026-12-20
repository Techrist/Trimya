import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Backdrop } from "@/components/public/Backdrop";
import { LoyaltyDemo } from "@/components/public/LoyaltyDemo";
import {
  ButtonLink,
  CheckList,
  CONTAINER,
  CTABand,
  FaqList,
  HERO_BAND,
  HERO_GUTTER,
  HERO_INNER,
  SectionHeading,
} from "@/components/public/primitives";
import {
  ChainScreen,
  ClientScreen,
  Phone,
  PhoneStage,
  ScannerScreen,
  Toast,
} from "@/components/public/visuals";
import { path, type Locale } from "@/i18n/routes";
import { FAQ } from "@/lib/faq";
import { FAQ_EN } from "@/lib/faq-en";
import { JsonLd, faqPage, siteGraph } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

/** Captures réelles de Trimya Pro affichées dans la section du guide. */
const GUIDE_SHOTS = {
  fr: {
    left: "/guide-pro/client-fiche-haut.webp",
    center: "/guide-pro/scan-06-pro-prix.webp",
    right: "/guide-pro/clients-liste.webp",
  },
  en: {
    left: "/guide-pro/en/client-fiche-haut.webp",
    center: "/guide-pro/en/statistiques.webp",
    right: "/guide-pro/en/clients-liste.webp",
  },
};

/** Une capture d'écran dans un cadre de téléphone. */
function ScreenShot({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <div className={cn("h-fit w-[15rem] shrink-0 rounded-[2.75rem] bg-ink p-[7px] shadow-lift sm:w-[17rem]", className)}>
      <Image
        src={src}
        alt={alt}
        width={390}
        height={844}
        sizes="(min-width: 640px) 272px, 240px"
        className="h-auto w-full rounded-[2.35rem]"
      />
    </div>
  );
}

const FR = {
  title: { before: "Plus jamais de ", marked: "carte papier", after: " perdue" },
  intro: "Trimya est l'application de carte de fidélité pour salons de coiffure et barbiers. Chaque client garde sa carte dans son téléphone : 4 coupes payées, la 5ᵉ offerte, automatiquement, sans triche, sans paperasse.",
  start: "Démarrer gratuitement",
  seePricing: "Voir les tarifs",
  toast: { title: "Coupe offerte débloquée", text: "Salon Kevin · à l'instant" },
  appsTitle: "Application de fidélité pour coiffeurs : deux applications, un seul écosystème",
  appsForClients: " pour les clients, ",
  appsRest: "pour les salons de coiffure et les chaînes. Elles s'ouvrent directement dans le navigateur et s'installent sur l'écran d'accueil. Le compteur de fidélité circule entre les deux en temps réel.",
  appsSoon: "Versions App Store et Google Play bientôt disponibles.",
  open: "Ouvrir",
  clientApp: "Pour les clients, gratuit",
  proApp: "Pour les salons et les chaînes",
  stepsTitle: "Comment fonctionne la carte de fidélité du salon : trois secondes, trois étapes",
  stepsIntro: "Tout est conçu pour ne PAS interrompre la vraie vie du salon.",
  steps: [
    { title: "Le client présente son QR", description: "Inscription par email en 30 secondes. Son code QR est dans sa poche, jamais perdu, jamais mouillé." },
    { title: "Le salon scanne", description: "Un tap sur la tablette du salon. Le compteur monte automatiquement, sans saisie manuelle." },
    { title: "La récompense tombe", description: "Au seuil défini par le salon (4, 5 ou plus), la prochaine coupe est offerte. Notification automatique au client." },
  ],
  guide: {
    title: "Prends en main Trimya Pro en quelques minutes",
    text: "Un guide pas à pas, avec captures d'écran, pour les gérants et leurs équipes : tout ce que tu peux faire dans l'app du salon.",
    points: ["Scanner un client et valider la coupe offerte", "Gérer clients, coiffeurs et rendez-vous", "Créer des offres et suivre tes statistiques"],
    cta: "Voir le guide Pro",
    alt: "Écran de Trimya Pro : choix du coiffeur et du prix de la coupe.",
  },
  personasTitle: "Une carte de fidélité digitale pour le client, le salon et le propriétaire",
  personasIntro: "Chacun a son app et son expérience taillée sur mesure.",
  more: "En savoir plus",
  personas: [
    {
      key: "clients" as const,
      title: "Le Client",
      subtitle: "App gratuite",
      features: ["Carte de fidélité QR personnelle", "Réservation de créneaux en ligne", "Notations de coiffeurs avec étoiles", "Notifications de récompense", "Coupe à domicile (Pro)"],
    },
    {
      key: "salons" as const,
      title: "Le Salon",
      subtitle: "Kiosque tablette",
      features: ["Scanner QR ultra-rapide", "Fiche client + historique", "Gestion de l'équipe", "Messagerie client", "Statistiques par coiffeur (Pro)", "Notifications push ciblées (Pro)", "Abonnement coupes illimitées (Pro)"],
    },
    {
      key: "chains" as const,
      title: "Le Propriétaire",
      subtitle: "Multi-salons",
      features: ["Dashboard consolidé multi-salons", "Fidélité partagée entre établissements", "Transferts de coiffeurs en 1 clic", "Comparaisons et benchmarks", "Essai Pro gratuit pour toute la chaîne"],
    },
  ],
  stats: [
    ["< 3s", "par scan"],
    ["0", "carte papier perdue"],
    ["100%", "traçabilité côté salon"],
  ],
  whyTitle: "Pensé pour les salons de coiffure africains",
  whyIntro: "On a regardé les salons du quartier avant de coder une seule ligne : coiffure homme, coiffure femme, coiffure enfant, tresses et coiffure africaine.",
  photoAlt: "Dans un salon, un coiffeur et une coiffeuse s'occupent de leurs clients.",
  localTitle: "Local par construction",
  localText: "Basé à Yaoundé. Paiement par Mobile Money ou virement, support WhatsApp, applications qui s'ouvrent dans le navigateur sans rien télécharger.",
  tags: ["Yaoundé", "Mobile Money", "Virement", "WhatsApp"],
  reasons: [
    { title: "Sécurité d'abord", text: "Données chiffrées, sauvegardes quotidiennes, cloisonnement total entre salons. Hébergement Europe." },
    { title: "Évolutif", text: "Du salon individuel à la chaîne, sans limite de salons avec Entreprise Pro : la plateforme grandit avec ton activité." },
    { title: "Sans engagement", text: "Aucun contrat d'engagement, aucun frais caché. Tu paies au mois, tu arrêtes quand tu veux." },
  ],
  faqTitle: "Questions fréquentes sur la carte de fidélité coiffeur",
  faqIntro: "Les réponses aux questions que les gérants de salon posent le plus souvent.",
  faqAll: "Voir toutes les questions",
  cta: { title: "Prêt à remplacer ta carte papier ?", text: "Démo gratuite de 14 jours · Activation sous 24h · Aucun engagement.", demo: "Démarrer la démo" },
};

const EN: typeof FR = {
  title: { before: "Never lose a ", marked: "paper card", after: " again" },
  intro: "Trimya is the loyalty card app for barbershops and hair salons. Every client keeps their card on their phone: pay for 4 haircuts, get the 5th free, automatically, with no cheating and no paperwork.",
  start: "Get started free",
  seePricing: "See pricing",
  toast: { title: "Free haircut unlocked", text: "Salon Kevin · just now" },
  appsTitle: "Barber loyalty app: two apps, one ecosystem",
  appsForClients: " for clients, ",
  appsRest: "for hair salons and chains. They open straight in the browser and install on the home screen. The loyalty counter moves between the two in real time.",
  appsSoon: "App Store and Google Play versions coming soon.",
  open: "Open",
  clientApp: "For clients, free",
  proApp: "For salons and chains",
  stepsTitle: "How the salon loyalty card works: three seconds, three steps",
  stepsIntro: "Everything is designed so it NEVER interrupts real life at the salon.",
  steps: [
    { title: "The client shows their QR", description: "Email sign-up in 30 seconds. The QR code lives in their pocket, never lost, never soggy." },
    { title: "The salon scans", description: "One tap on the salon tablet. The counter goes up automatically, with nothing to type." },
    { title: "The reward lands", description: "At the threshold set by the salon (4, 5 or more), the next haircut is free. The client is notified automatically." },
  ],
  guide: {
    title: "Get to grips with Trimya Pro in minutes",
    text: "A step-by-step guide with screenshots for salon owners and their teams: everything you can do in the salon app.",
    points: ["Scan a client and validate the free haircut", "Manage clients, barbers and appointments", "Create offers and track your statistics"],
    cta: "See the Pro guide",
    alt: "Trimya Pro screen: salon statistics.",
  },
  personasTitle: "A digital loyalty card for the client, the salon and the owner",
  personasIntro: "Each one gets their own app and a tailored experience.",
  more: "Learn more",
  personas: [
    {
      key: "clients",
      title: "The Client",
      subtitle: "Free app",
      features: ["Personal QR loyalty card", "Online slot booking", "Star ratings for barbers", "Reward notifications", "At-home haircuts (Pro)"],
    },
    {
      key: "salons",
      title: "The Salon",
      subtitle: "Tablet kiosk",
      features: ["Lightning-fast QR scanner", "Client profile + history", "Team management", "Client messaging", "Stats per barber (Pro)", "Targeted push notifications (Pro)", "Unlimited haircut subscription (Pro)"],
    },
    {
      key: "chains",
      title: "The Owner",
      subtitle: "Multi-salon",
      features: ["Consolidated multi-salon dashboard", "Loyalty shared across locations", "One-click barber transfers", "Comparisons and benchmarks", "Free Pro trial for the whole chain"],
    },
  ],
  stats: [
    ["< 3s", "per scan"],
    ["0", "paper cards lost"],
    ["100%", "traceability for the salon"],
  ],
  whyTitle: "Designed for African hair salons",
  whyIntro: "We watched neighbourhood barber shops and hair salons before writing a single line of code: men's, women's and kids' hairstyles, braids and African styles.",
  photoAlt: "In a salon, two barbers are looking after their clients.",
  localTitle: "Local by design",
  localText: "Based in Yaoundé. Payment by Mobile Money or bank transfer, WhatsApp support, apps that open in the browser with nothing to download.",
  tags: ["Yaoundé", "Mobile Money", "Bank transfer", "WhatsApp"],
  reasons: [
    { title: "Security first", text: "Encrypted data, daily backups, complete separation between salons. Hosted in Europe." },
    { title: "Built to grow", text: "From a single salon to a chain, with no salon limit on Enterprise Pro: the platform grows with your business." },
    { title: "No commitment", text: "No lock-in contract, no hidden fees. You pay monthly and stop whenever you want." },
  ],
  faqTitle: "Barber loyalty card: frequently asked questions",
  faqIntro: "Answers to the questions salon owners ask most often.",
  faqAll: "See all questions",
  cta: { title: "Ready to replace your paper card?", text: "Free 14-day demo · Activation within 24h · No commitment.", demo: "Start the demo" },
};

export function HomeView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const pricing = { label: t.seePricing, href: path("pricing", locale) };
  // Mêmes questions affichées et balisées (FAQPage). Indices de faq.ts / faq-en.ts :
  // définition, fonctionnement, gratuité client, tarif, essai, installation.
  const allFaq = locale === "en" ? FAQ_EN : FAQ;
  const faqItems = [0, 2, 3, 6, 7, 4].map((i) => allFaq[i]);
  return (
    <>
      {/* Données structurées schema.org : organisation, site et les deux
          applications (voir lib/jsonld.tsx). */}
      <JsonLd data={siteGraph(locale)} />
      <JsonLd data={faqPage(faqItems)} />

      {/* HERO */}
      <section className={cn(HERO_BAND, "flex min-h-svh flex-col")}>
        <Backdrop src="/images/hero.webp" priority veil="bg-white/55" />
        <div className={HERO_GUTTER}>
          <div
            className={cn(
              HERO_INNER,
              "flex flex-col items-center pb-8 pt-8 text-center lg:pt-[clamp(1.25rem,4vh,4rem)]",
            )}
          >
            <h1 className="rise max-w-5xl text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[clamp(3rem,9vh,5.5rem)]">
              {t.title.before}
              <span className="marker">{t.title.marked}</span>
              {t.title.after}
            </h1>
            <p className="rise rise-2 mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              {t.intro}
            </p>
            <div className="rise rise-2 mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <ButtonLink label={t.start} href={path("contact", locale)} arrow />
              <ButtonLink {...pricing} variant="secondary" />
            </div>
          </div>
        </div>

        {/* Les téléphones prennent toute la hauteur restante ; agrandis par
            .hero-phones, leur partie basse reste hors de l'écran. */}
        <PhoneStage className="hero-stage rise rise-3 mt-auto h-auto min-h-[12rem] grow basis-0 sm:h-auto lg:min-h-[18rem]">
          <div className="hero-phones relative flex h-full w-full items-start justify-center">
            <Phone
              tone="dark"
              className="absolute left-1/2 top-20 hidden -translate-x-[24rem] -rotate-6 md:block"
            >
              <ScannerScreen locale={locale} />
            </Phone>
            <Phone className="absolute left-1/2 top-20 hidden translate-x-[7rem] rotate-6 md:block">
              <ChainScreen locale={locale} />
            </Phone>
            <Phone className="relative z-10 self-start">
              <ClientScreen locale={locale} />
            </Phone>
            <Toast
              {...t.toast}
              className="absolute left-1/2 top-4 z-20 hidden w-max -translate-x-[25rem] -rotate-3 lg:flex"
            />
          </div>
        </PhoneStage>
      </section>

      {/* LES DEUX APPLICATIONS */}
      <section className={cn(CONTAINER, "py-20 sm:py-28")}>
        <div className="reveal grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <SectionHeading title={t.appsTitle} />
            <p className="mt-5 leading-relaxed text-text-muted">
              <strong className="text-text">Trimya</strong>
              {t.appsForClients}
              <strong className="text-text">Trimya Pro</strong>{" "}
              {t.appsRest}
            </p>
            <p className="mt-3 text-sm text-text-dim">{t.appsSoon}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
            <AppDoor
              open={t.open}
              name="Trimya"
              sub={t.clientApp}
              href="https://app.trimya.app"
              className="bg-gradient-to-br from-sun to-[#ffb01f] text-ink"
            />
            <AppDoor
              open={t.open}
              name="Trimya Pro"
              sub={t.proApp}
              href="https://pro.trimya.app"
              className="bg-ink text-on-ink sm:mt-10"
            />
          </div>
        </div>
      </section>

      {/* FONCTIONNEMENT */}
      <section className="border-y border-border bg-surface py-20 sm:py-28">
        <div className={cn(CONTAINER, "grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20")}>
          <div>
            <SectionHeading title={t.stepsTitle} description={t.stepsIntro} />
            <ol className="mt-10 space-y-8">
              {t.steps.map((step, i) => (
                <li key={step.title} className="reveal flex gap-5">
                  <span
                    aria-hidden
                    className="font-display w-8 shrink-0 text-4xl font-bold leading-none text-primary"
                  >
                    {i + 1}
                  </span>
                  <div className="border-t border-border pt-2">
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal rounded-[2.5rem] bg-bg p-3 sm:p-8">
            <LoyaltyDemo locale={locale} />
          </div>
        </div>
      </section>

      {/* TROIS UTILISATEURS */}
      <section className={cn(CONTAINER, "py-20 sm:py-28")}>
        <SectionHeading title={t.personasTitle} description={t.personasIntro} />
        <div className="mt-14 border-t border-border">
          {t.personas.map((p) => (
            <article
              key={p.key}
              className="reveal group grid gap-6 border-b border-border py-9 lg:grid-cols-[1fr_1.4fr_auto] lg:items-start lg:gap-12"
            >
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-primary-ink sm:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{p.subtitle}</p>
              </div>
              <CheckList
                items={p.features}
                className="grid gap-x-8 gap-y-3 space-y-0 sm:grid-cols-2"
              />
              <Link
                href={path(p.key, locale)}
                className="inline-flex items-center gap-3 justify-self-start text-sm font-semibold"
              >
                <span className="lg:sr-only">
                  {t.more}
                  <span className="sr-only"> : {p.title}</span>
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface transition-colors group-hover:border-primary group-hover:bg-primary">
                  <ArrowRight aria-hidden className="h-5 w-5" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* GUIDE PRO : même ambiance que le hero (photo claire, vrais écrans de
          l'app en éventail, coupés en bas), texte à gauche et écrans à droite. */}
      <section className="relative isolate overflow-hidden">
        <Backdrop src="/images/hero.webp" veil="bg-white/65" />
        <div className={cn(CONTAINER, "reveal grid gap-12 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.05fr] lg:gap-10")}>
          <div className="lg:self-center lg:pb-24">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              {t.guide.title}
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-text-muted sm:text-lg">{t.guide.text}</p>
            <CheckList items={t.guide.points} className="mt-7" />
            <ButtonLink
              label={t.guide.cta}
              href={path("proGuide", locale)}
              arrow
              className="mt-9"
            />
          </div>
          <div className="fade-bottom relative flex h-[24rem] justify-center overflow-hidden sm:h-[30rem] lg:h-[34rem]">
            <ScreenShot
              src={GUIDE_SHOTS[locale].left}
              className="absolute left-1/2 top-20 hidden -translate-x-[17rem] -rotate-6 sm:max-lg:block xl:block"
            />
            <ScreenShot
              src={GUIDE_SHOTS[locale].right}
              className="absolute left-1/2 top-20 hidden translate-x-[2rem] rotate-6 sm:max-lg:block xl:block"
            />
            <ScreenShot
              src={GUIDE_SHOTS[locale].center}
              alt={t.guide.alt}
              className="relative z-10 mt-3 self-start"
            />
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="relative isolate overflow-hidden bg-gradient-to-r from-sun to-primary text-ink">
        {/* Sous 1024 px la photo est agrandie : les outils sortent du cadre. */}
        <Backdrop src="/images/chiffres.webp" className="scale-[1.7] lg:scale-100" />
        <dl className={cn(CONTAINER, "reveal grid md:min-h-[22rem] md:grid-cols-[1.4fr_1fr_1fr] md:content-center lg:px-[16%]")}>
          {t.stats.map(([n, label]) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end border-ink/15 py-8 max-md:border-b max-md:last:border-b-0 sm:py-14 md:border-r md:px-10 md:first:pl-0 md:last:border-r-0"
            >
              <dt className="mt-2 text-sm font-semibold">{label}</dt>
              <dd className="font-display text-6xl font-bold leading-none tracking-[-0.04em] sm:text-7xl">
                {n}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* POURQUOI TRIMYA */}
      <section className={cn(CONTAINER, "py-20 sm:py-28")}>
        <SectionHeading title={t.whyTitle} description={t.whyIntro} />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="reveal flex flex-col overflow-hidden rounded-[2rem] bg-surface shadow-soft">
            <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:min-h-80 lg:flex-1">
              <Image
                src="/images/salon.webp"
                alt={t.photoAlt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            <div className="flex flex-col gap-8 p-8 sm:p-12">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {t.localTitle}
                </h3>
                <p className="mt-4 max-w-lg leading-relaxed text-text-muted">{t.localText}</p>
              </div>
              <ul className="flex flex-wrap gap-2 text-sm font-semibold">
                {t.tags.map((tag, i) => (
                  <li
                    key={tag}
                    className={cn(
                      "rounded-full px-4 py-2",
                      i === 0 ? "bg-ink text-on-ink" : "bg-surface-elevated",
                    )}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="divide-y divide-border">
            {t.reasons.map((r) => (
              <div key={r.title} className="reveal px-1 py-7 first:pt-2 sm:px-6">
                <h3 className="font-display text-2xl font-bold tracking-tight">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUESTIONS FRÉQUENTES */}
      <section className={cn(CONTAINER, "pb-20 sm:pb-28")}>
        <SectionHeading title={t.faqTitle} description={t.faqIntro} />
        <div className="mt-10 max-w-3xl">
          <FaqList items={faqItems} headingLevel="h3" />
          <Link
            href={path("faq", locale)}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
          >
            {t.faqAll}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA FINAL */}
      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: path("contact", locale) }}
        secondaryCta={pricing}
      />
    </>
  );
}

function AppDoor({
  open,
  name,
  sub,
  href,
  className,
}: {
  open: string;
  name: string;
  sub: string;
  href: string;
  className: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group flex min-h-52 flex-col justify-between gap-8 rounded-[2rem] p-7 shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift sm:min-h-72",
        className,
      )}
    >
      <span className="flex items-start justify-between gap-4">
        <span className="text-sm font-medium">{sub}</span>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight aria-hidden className="h-5 w-5" />
        </span>
      </span>
      <span className="font-display text-4xl font-bold leading-none tracking-tight">
        <span className="mb-1 block text-base font-semibold">{open} </span>
        {name}
      </span>
    </a>
  );
}
