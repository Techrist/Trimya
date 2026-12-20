import {
  CheckList,
  CONTAINER,
  CTABand,
  PageHero,
  SectionHeading,
} from "@/components/public/primitives";
import { ChainScreen, Phone, PhoneStage, Toast } from "@/components/public/visuals";
import { path, type Locale } from "@/i18n/routes";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { SHOW_PRICES } from "@/lib/site-plans";
import { cn } from "@/lib/cn";

const FR = {
  crumb: "Pour les chaînes",
  title: { before: "Pilote ta chaîne ", marked: "comme une vraie entreprise" },
  intro: "Gestion multi-salons de coiffure, tableau de bord consolidé, carte de fidélité partagée entre tes salons, transferts de coiffeurs en 1 clic. Jusqu'à 5 salons avec Entreprise Standard, illimités avec Entreprise Pro.",
  demo: "Demander une démo",
  seePricing: "Voir les tarifs",
  toast: { title: "Transfert effectué", text: "Un coiffeur rejoint Mvan" },
  powersTitle: "Des fonctionnalités pensées pour les chaînes de salons",
  powersIntro: "Conçues spécifiquement pour les propriétaires de chaînes de salons.",
  powers: [
    { title: "Dashboard consolidé", description: "KPIs agrégés sur tous tes salons : clients totaux, coupes 30j, CA cumulé, top salon. Drill-down par établissement pour analyser en détail." },
    { title: "Fidélité partagée", description: "Activable en 1 clic. Un client compte ses coupes sur TOUS tes salons. Ta marque devient sa carte de fidélité, peu importe l'établissement visité." },
    { title: "Transferts coiffeurs", description: "Déplace un coiffeur d'un salon à l'autre en 1 clic. L'historique de coupes reste rattaché au salon source ; sa réputation (notes) le suit." },
    { title: "Détection points chauds", description: "Coiffeurs flaggés (note < 3), abonnements à expiration, salons en sous-activité — tout est visible avant que ça devienne un problème." },
  ],
  plansTitle: "Choisis ton tier",
  plansIntro: "Selon que tu veux les fonctionnalités essentielles ou la puissance complète Pro.",
  recommended: "Recommandé",
  perMonth: "FCFA / mois",
  onRequest: "Sur demande",
  plans: [
    {
      name: "Entreprise Standard",
      price: "25 000",
      description: "Pour les chaînes qui veulent l'essentiel : fidélité, messagerie, équipe.",
      features: ["Jusqu'à 5 salons inclus", "Tous les salons passent en Standard", "Dashboard consolidé multi-salons", "Fidélité partagée + transferts coiffeurs", "Messagerie, horaires, file d'attente", "Facturation unifiée"],
    },
    {
      name: "Entreprise Pro",
      price: "40 000",
      description: "Pour les chaînes ambitieuses : toute la puissance Pro sur tous tes salons.",
      features: ["Salons illimités", "Tous les salons passent en Pro", "Réservations + abonnements + stats avancées", "Stats par coiffeur sur chaque salon", "Transferts coiffeurs + fidélité partagée", "Support prioritaire WhatsApp"],
    },
  ],
  trialTitle: "Trimya peut t'accorder un essai Pro de 14 jours",
  trialHeading: "Essai propagé sur tous tes salons",
  trialBefore: "Quand notre équipe t'accorde un essai Pro de 14 jours, il est ",
  trialStrong: "automatiquement propagé sur tous tes salons",
  trialAfter: " via le mécanisme de plan hérité. Aucun salon n'a besoin de l'activer manuellement.",
  trialEnd: "À l'expiration, tes salons retombent sur leur plan brut individuel. Aucun risque de coupure brutale du service.",
  cta: { title: "Tu gères 2 salons ou plus ?", text: "Contacte-nous pour un onboarding personnalisé et 14 jours d'essai Pro pour toute la chaîne.", demo: "Démarrer la démo" },
};

const EN: typeof FR = {
  crumb: "For chains",
  title: { before: "Run your chain ", marked: "like a real company" },
  intro: "Multi-salon management, consolidated dashboard, a loyalty card shared between your salons and one-click barber transfers. Up to 5 salons with Enterprise Standard, unlimited with Enterprise Pro.",
  demo: "Request a demo",
  seePricing: "See pricing",
  toast: { title: "Transfer complete", text: "A barber joins Mvan" },
  powersTitle: "Features designed for salon chains",
  powersIntro: "Built specifically for owners of salon chains.",
  powers: [
    { title: "Consolidated dashboard", description: "Combined KPIs for all your salons: total clients, haircuts over 30 days, cumulative revenue, top salon. Drill down by location for detailed analysis." },
    { title: "Shared loyalty", description: "Switch it on in one click. A client collects haircuts across ALL your salons. Your brand becomes their loyalty card, whichever location they visit." },
    { title: "Barber transfers", description: "Move a barber from one salon to another in one click. Haircut history stays with the original salon; their reputation (ratings) follows them." },
    { title: "Hot spot detection", description: "Flagged barbers (rating below 3), expiring subscriptions, quiet salons — you see it all before it becomes a problem." },
  ],
  plansTitle: "Choose your tier",
  plansIntro: "Depending on whether you want the essentials or the full power of Pro.",
  recommended: "Recommended",
  perMonth: "FCFA / month",
  onRequest: "On request",
  plans: [
    {
      name: "Enterprise Standard",
      price: "25,000",
      description: "For chains that want the essentials: loyalty, messaging, team.",
      features: ["Up to 5 salons included", "All salons move to Standard", "Consolidated multi-salon dashboard", "Shared loyalty + barber transfers", "Messaging, opening hours, queue", "Unified billing"],
    },
    {
      name: "Enterprise Pro",
      price: "40,000",
      description: "For ambitious chains: the full power of Pro in every salon.",
      features: ["Unlimited salons", "All salons move to Pro", "Booking + subscriptions + advanced stats", "Stats per barber in every salon", "Barber transfers + shared loyalty", "Priority WhatsApp support"],
    },
  ],
  trialTitle: "Trimya can grant you a 14-day Pro trial",
  trialHeading: "The trial applies to all your salons",
  trialBefore: "When our team grants you a 14-day Pro trial, it is ",
  trialStrong: "automatically applied to all your salons",
  trialAfter: " through plan inheritance. No salon needs to activate it manually.",
  trialEnd: "When it expires, your salons return to their own individual plan. No risk of service being cut off abruptly.",
  cta: { title: "Do you run 2 salons or more?", text: "Contact us for personal onboarding and a 14-day Pro trial for the whole chain.", demo: "Start the demo" },
};

const POWER_STYLES = [
  "bg-surface lg:col-span-7",
  "bg-gradient-to-br from-sun to-[#ffb01f] lg:col-span-5",
  "bg-surface-elevated lg:col-span-5",
  "bg-surface lg:col-span-7",
];

export function ChainsView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const contact = path("contact", locale);
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("chains", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
        primaryCta={{ label: t.demo, href: contact }}
        secondaryCta={{ label: t.seePricing, href: path("pricing", locale) }}
        visual={
          <PhoneStage>
            <Phone className="rotate-2">
              <ChainScreen locale={locale} />
            </Phone>
            <Toast {...t.toast} className="absolute bottom-20 left-1/2 w-max -translate-x-[85%] -rotate-3" />
          </PhoneStage>
        }
      />

      <section className={cn(CONTAINER, "py-20 sm:py-28")}>
        <SectionHeading title={t.powersTitle} description={t.powersIntro} />
        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {t.powers.map((f, i) => (
            <div key={f.title} className={cn("reveal flex min-h-56 flex-col justify-end rounded-[2rem] p-8 shadow-soft sm:p-10", POWER_STYLES[i])}>
              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{f.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-text sm:text-base">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface py-20 sm:py-28">
        <div className={CONTAINER}>
          <SectionHeading title={t.plansTitle} description={t.plansIntro} />
          <div className="mt-14 grid items-start gap-6 lg:grid-cols-2">
            {t.plans.map((plan, i) => {
              const featured = i === 1;
              const muted = featured ? "text-on-ink-muted" : "text-text-muted";
              return (
                <div
                  key={plan.name}
                  className={cn(
                    "reveal rounded-[2rem] p-8 sm:p-10",
                    featured ? "bg-ink text-on-ink shadow-lift" : "border border-border bg-bg lg:mt-10",
                  )}
                >
                  {featured ? (
                    <p className="mb-4 inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">
                      {t.recommended}
                    </p>
                  ) : null}
                  <h3 className="font-display text-2xl font-bold tracking-tight">{plan.name}</h3>
                  <p className={cn("mt-2 text-sm", muted)}>{plan.description}</p>
                  {SHOW_PRICES ? (
                    <p className="mt-8">
                      <span className="font-display text-5xl font-bold tracking-tight">{plan.price}</span>
                      <span className={cn("ml-2 text-sm", muted)}>{t.perMonth}</span>
                    </p>
                  ) : (
                    <p className="mt-8 font-display text-3xl font-bold tracking-tight">{t.onRequest}</p>
                  )}
                  <CheckList items={plan.features} onDark={featured} className="mt-8" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={cn(CONTAINER, "pt-20 sm:pt-28")}>
        <div className="reveal grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading title={t.trialTitle} />
          <div className="rounded-[2rem] bg-sun-wash p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold tracking-tight">{t.trialHeading}</h3>
            <p className="mt-4 leading-relaxed text-text-muted">
              {t.trialBefore}
              <strong className="text-text">{t.trialStrong}</strong>
              {t.trialAfter}
            </p>
            <p className="mt-3 leading-relaxed text-text-muted">{t.trialEnd}</p>
          </div>
        </div>
      </section>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: contact }}
      />
    </>
  );
}
