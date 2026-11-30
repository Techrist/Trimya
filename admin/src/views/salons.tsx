import { Backdrop } from "@/components/public/Backdrop";
import {
  CONTAINER,
  CTABand,
  FeatureGroups,
  PageHero,
  SectionHeading,
  Steps,
} from "@/components/public/primitives";
import { Phone, PhoneStage, ScannerScreen, Toast } from "@/components/public/visuals";
import { path, type Locale } from "@/i18n/routes";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

const FR = {
  crumb: "Pour les salons",
  title: { before: "Le logiciel de gestion ", marked: "fait pour ton salon" },
  intro: "Carte de fidélité par QR code, fiche client, gestion de l'équipe de coiffeurs et file d'attente, à partir de 10 000 FCFA par mois. Avec le plan Pro à 15 000 FCFA : réservations en ligne, abonnement coupes illimitées et statistiques avancées. Une tablette à l'accueil et tout est sous contrôle.",
  demo: "Démarrer la démo",
  seePricing: "Voir les tarifs",
  toast: { title: "Brice N. · +1 coupe", text: "Compteur mis à jour" },
  featuresTitle: "Fonctionnalités clés",
  featuresIntro: "Conçu avec et pour des salons camerounais : salon de coiffure homme, femme ou mixte, barbier. Pas de Excel, pas de cahier.",
  groups: [
    {
      title: "Fidéliser",
      intro: "Le client revient, et tu le reconnais.",
      items: [
        { title: "Scanner QR ultra-rapide", description: "Le client présente son QR, ton coiffeur tap. Compteur de fidélité automatique, déclenchement de la récompense au seuil." },
        { title: "Fiche client complète", description: "Historique de toutes les visites, badge VIP, notes privées, recherche instantanée par nom ou téléphone." },
        { title: "Messagerie + templates", description: "Chat 1-to-1 avec chaque client, templates de messages réutilisables, push automatiques. (Standard+)" },
        { title: "Notifications ciblées", description: "Promo de fin de mois ? Envoie une notif à tous tes clients VIP en 1 clic. (Plan Pro)" },
      ],
    },
    {
      title: "Organiser",
      intro: "La journée se prépare avant l'ouverture.",
      items: [
        { title: "Réservations en ligne", description: "Tes clients réservent depuis leur app. Tu acceptes, refuses ou contre-proposes en 1 tap. (Plan Pro)" },
        { title: "File d'attente intelligente", description: "Tes clients signalent leur arrivée, tu prépares leur poste. Stats du taux d'arrivée vs no-show." },
      ],
    },
    {
      title: "Développer",
      intro: "Des chiffres clairs et des revenus réguliers.",
      items: [
        { title: "Stats temps réel", description: "Chiffre d'affaires, nombre de coupes, taux de récompense, par période. Stats par coiffeur en plan Pro." },
        { title: "Abonnement illimité", description: "Active un client en illimité contre paiement mensuel. Source de revenus récurrents. (Plan Pro)" },
        { title: "Plan Entreprise", description: "Plusieurs salons sous un même compte ? Passe en Entreprise pour un dashboard consolidé et la fidélité partagée." },
      ],
    },
  ],
  whyTitle: "Du temps gagné, des clients fidélisés",
  whyIntro: "Les bénéfices concrets pour ton activité.",
  benefits: [
    "Fini les cartes papier perdues, les compteurs faux, les discussions avec les clients sur leur progression",
    "Stats temps réel pour piloter ton équipe au chiffre près — qui ramène le plus de CA, qui a les meilleures notes",
    "Notifications automatiques aux clients qui n'ont pas mis les pieds depuis 2 mois — sans intervention manuelle",
    "Abonnement coupes illimitées = revenus récurrents prévisibles chaque mois",
    "Mise en service en 24h, formation comprise. Si tu sais utiliser WhatsApp, tu sais utiliser Trimya Pro",
    "Sans engagement. Tu paies au mois, tu arrêtes quand tu veux",
  ],
  stepsTitle: "3 étapes pour activer ton salon",
  steps: [
    { title: "Contacte-nous", description: "WhatsApp, email, ou via le formulaire. On t'envoie un code d'activation unique." },
    { title: "Active la tablette", description: "Sur n'importe quelle tablette ou téléphone : ouvre pro.trimya.app dans le navigateur, installe Trimya Pro sur l'écran d'accueil, entre ton code, c'est fini. Rien à télécharger." },
    { title: "Scan ton premier client", description: "Le compteur tourne tout seul. Les récompenses se déclenchent automatiquement. Tu t'occupes des coupes, on s'occupe du reste." },
  ],
  cta: { title: "14 jours d'essai Pro gratuit", text: "À l'activation, ton salon démarre directement en Pro pendant 14 jours. Toutes les features débloquées. Sans engagement.", activate: "Activer mon salon" },
};

const EN: typeof FR = {
  crumb: "For salons",
  title: { before: "Management software ", marked: "made for your salon" },
  intro: "QR code loyalty card, client profiles, barber team management and queue, from 10,000 FCFA a month. With the Pro plan at 15,000 FCFA: online booking, unlimited haircut subscription and advanced statistics. One tablet at the front desk and everything is under control.",
  demo: "Start the demo",
  seePricing: "See pricing",
  toast: { title: "Brice N. · +1 cut", text: "Counter updated" },
  featuresTitle: "Key features",
  featuresIntro: "Designed with and for Cameroonian salons: barber shops, women's and unisex hair salons. No spreadsheets, no notebooks.",
  groups: [
    {
      title: "Retain",
      intro: "Clients come back, and you recognise them.",
      items: [
        { title: "Lightning-fast QR scanner", description: "The client shows their QR, your barber taps. Automatic loyalty counter, reward triggered at the threshold." },
        { title: "Complete client profile", description: "History of every visit, VIP badge, private notes, instant search by name or phone." },
        { title: "Messaging + templates", description: "One-to-one chat with each client, reusable message templates, automatic push notifications. (Standard+)" },
        { title: "Targeted notifications", description: "End-of-month offer? Notify all your VIP clients in one click. (Pro plan)" },
      ],
    },
    {
      title: "Organise",
      intro: "The day is ready before you open.",
      items: [
        { title: "Online booking", description: "Clients book from their app. You accept, decline or suggest another time in one tap. (Pro plan)" },
        { title: "Smart queue", description: "Clients say they are on the way and you prepare their chair. Stats on arrivals versus no-shows." },
      ],
    },
    {
      title: "Grow",
      intro: "Clear figures and steady income.",
      items: [
        { title: "Real-time stats", description: "Revenue, number of haircuts and reward rate, by period. Stats per barber on the Pro plan." },
        { title: "Unlimited subscription", description: "Give a client unlimited haircuts for a monthly payment. A source of recurring revenue. (Pro plan)" },
        { title: "Enterprise plan", description: "Several salons under one account? Move to Enterprise for a consolidated dashboard and shared loyalty." },
      ],
    },
  ],
  whyTitle: "Time saved, loyal clients",
  whyIntro: "Concrete benefits for your business.",
  benefits: [
    "No more lost paper cards, wrong counts or arguments with clients about their progress",
    "Real-time stats to run your team precisely — who brings in the most revenue, who has the best ratings",
    "Automatic notifications to clients who have not visited for 2 months — with nothing to do by hand",
    "Unlimited haircut subscriptions = predictable recurring revenue every month",
    "Up and running within 24h, training included. If you can use WhatsApp, you can use Trimya Pro",
    "No commitment. You pay monthly and stop whenever you want",
  ],
  stepsTitle: "3 steps to activate your salon",
  steps: [
    { title: "Contact us", description: "On WhatsApp, by email or through the form. We send you a unique activation code." },
    { title: "Activate the tablet", description: "On any tablet or phone: open pro.trimya.app in the browser, install Trimya Pro on the home screen, enter your code, done. Nothing to download." },
    { title: "Scan your first client", description: "The counter runs by itself. Rewards are triggered automatically. You take care of the haircuts, we take care of the rest." },
  ],
  cta: { title: "14-day free Pro trial", text: "On activation, your salon starts directly on Pro for 14 days. Every feature unlocked. No commitment.", activate: "Activate my salon" },
};

export function SalonsView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const contact = path("contact", locale);
  const pricing = { label: t.seePricing, href: path("pricing", locale) };
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("salons", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
        primaryCta={{ label: t.demo, href: contact }}
        secondaryCta={pricing}
        visual={
          <PhoneStage>
            <Phone tone="dark" className="-rotate-3">
              <ScannerScreen locale={locale} />
            </Phone>
            <Toast {...t.toast} className="absolute bottom-20 left-1/2 w-max -translate-x-[85%] -rotate-3" />
          </PhoneStage>
        }
      />

      <section className={cn(CONTAINER, "py-20 sm:py-28")}>
        <SectionHeading title={t.featuresTitle} description={t.featuresIntro} className="mb-12" />
        <FeatureGroups groups={t.groups} />
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-16 text-on-ink sm:py-24">
        <Backdrop src="/images/salons-pro.webp" veil="bg-ink/55" className="object-[75%_50%]" />
        <div className={CONTAINER}>
          <h2 className="max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-[2.75rem]">
            {t.whyTitle}
          </h2>
          <p className="mt-4 text-on-ink-muted">{t.whyIntro}</p>
          <ol className="mt-12 grid gap-x-16 md:grid-cols-2">
            {t.benefits.map((benefit, i) => (
              <li key={benefit} className="reveal flex gap-5 border-t border-white/15 py-6">
                <span aria-hidden className="font-display w-9 shrink-0 text-2xl font-bold text-sun">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={cn(CONTAINER, "pt-20 sm:pt-28")}>
        <SectionHeading title={t.stepsTitle} className="mb-16" />
        <Steps steps={t.steps} />
      </section>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.activate, href: contact }}
        secondaryCta={pricing}
      />
    </>
  );
}
