import {
  ButtonLink,
  CheckList,
  CONTAINER,
  CTABand,
  FaqList,
  PageHero,
  SectionHeading,
} from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { SHOW_PRICES, plansFor, type Plan } from "@/lib/site-plans";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

const FR = {
  crumb: "Tarifs",
  title: { before: "Choisis le plan ", marked: "adapté à ton salon" },
  intro: "Du salon individuel à la chaîne, sans limite de salons avec Entreprise Pro. Sans engagement, sans frais cachés, paiement en FCFA par Mobile Money ou virement.",
  single: "Plans pour un salon",
  chainsTitle: "Plusieurs salons sous un seul compte",
  faqTitle: "Questions fréquentes",
  popular: "Populaire",
  free: "Gratuit",
  numberLocale: "fr-FR",
  perMonth: "FCFA / mois",
  onRequest: "Sur demande",
  startFree: "Commencer gratuitement",
  subscribe: "Souscrire",
  faq: [
    { question: "Comment se passe le paiement ?", answer: "En dehors de l'app. Virement bancaire, Mobile Money (Orange Money, MTN MoMo, Wave) ou espèces auprès d'un représentant Trimya. À réception, on active manuellement ton plan dans Trimya Admin sous 24h ouvrées." },
    { question: "Y a-t-il un engagement ?", answer: "Aucun. Tu paies au mois, au trimestre ou à l'année (selon ce qui t'arrange). Tu peux arrêter quand tu veux — aucun remboursement n'est dû pour le temps restant, mais tu gardes l'accès jusqu'à l'échéance prépayée." },
    { question: "Y a-t-il une période d'essai ?", answer: "Oui. Tout nouveau salon démarre avec 14 jours d'essai Pro gratuit à l'activation. Toutes les fonctionnalités Pro débloquées. À l'expiration, tu bascules sur Découverte (gratuit) sauf si tu as souscrit." },
    { question: "Que se passe-t-il si je ne paie pas à temps ?", answer: "Ton salon retombe automatiquement sur le plan Découverte (gratuit). Les abonnements coupes illimitées actifs de tes clients restent valides jusqu'à leur expiration, mais tu ne peux pas en créer de nouveaux tant que tu n'es pas remonté en Pro." },
    { question: "L'app coûte quelque chose pour mes clients ?", answer: "Non. L'app Trimya côté client est 100% gratuite, sans abonnement, sans achat in-app. Les seuls frais facturés au client sont les services réels du salon (coupes, abonnements coupes illimitées), payés directement au salon comme aujourd'hui." },
    { question: "Et si j'ai plus de 5 salons avec l'Entreprise Standard ?", answer: "Passe à Entreprise Pro : le nombre de salons y est illimité." },
  ],
  cta: { title: "Une question, un cas particulier ?", text: "Discutons-en — chaque salon a ses spécificités.", contact: "Nous contacter" },
};

const EN: typeof FR = {
  crumb: "Pricing",
  title: { before: "Choose the plan ", marked: "that fits your salon" },
  intro: "From a single salon to a chain, with no salon limit on Enterprise Pro. No commitment, no hidden fees, payment in FCFA by Mobile Money or bank transfer.",
  single: "Plans for a single salon",
  chainsTitle: "Several salons under one account",
  faqTitle: "Frequently asked questions",
  popular: "Popular",
  free: "Free",
  numberLocale: "en-US",
  perMonth: "FCFA / month",
  onRequest: "On request",
  startFree: "Start for free",
  subscribe: "Subscribe",
  faq: [
    { question: "How does payment work?", answer: "Outside the app. Bank transfer, Mobile Money (Orange Money, MTN MoMo, Wave) or cash with a Trimya representative. Once received, we activate your plan manually in Trimya Admin within 24 business hours." },
    { question: "Is there any commitment?", answer: "None. You pay monthly, quarterly or yearly (whatever suits you). You can stop whenever you like — no refund is due for the remaining time, but you keep access until the prepaid period ends." },
    { question: "Is there a trial period?", answer: "Yes. Every new salon starts with a 14-day free Pro trial on activation. All Pro features unlocked. When it expires, you move to Discovery (free) unless you have subscribed." },
    { question: "What happens if I do not pay on time?", answer: "Your salon automatically returns to the Discovery plan (free). Your clients' active unlimited haircut subscriptions remain valid until they expire, but you cannot create new ones until you move back up to Pro." },
    { question: "Does the app cost my clients anything?", answer: "No. The Trimya client app is 100% free, with no subscription and no in-app purchase. Clients only pay for the salon's actual services (haircuts, unlimited haircut subscriptions), directly to the salon as they do today." },
    { question: "What if I have more than 5 salons on Enterprise Standard?", answer: "Move to Enterprise Pro: the number of salons is unlimited." },
  ],
  cta: { title: "A question, a special case?", text: "Let's talk — every salon is different.", contact: "Contact us" },
};

export function PricingView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const plans = plansFor(locale);
  const contact = path("contact", locale);
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("pricing", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
      />

      <section className={cn(CONTAINER, "pt-14 sm:pt-20")}>
        <h2 className="sr-only">{t.single}</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.slice(0, 3).map((plan) => (
            <PlanColumn key={plan.id} plan={plan} t={t} href={contact} />
          ))}
        </div>
      </section>

      <section className={cn(CONTAINER, "py-20 sm:py-28")}>
        <SectionHeading title={t.chainsTitle} className="mb-10" />
        <div className="space-y-4">
          {plans.slice(3).map((plan) => (
            <ChainRow key={plan.id} plan={plan} t={t} href={contact} />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-20 sm:py-28">
        <div className={cn(CONTAINER, "grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16")}>
          <SectionHeading title={t.faqTitle} className="lg:sticky lg:top-28 lg:self-start" />
          <div className="rounded-[2rem] bg-bg p-3 sm:p-5">
            <FaqList items={t.faq} />
          </div>
        </div>
      </section>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.contact, href: contact }}
      />
    </>
  );
}

type RowProps = { plan: Plan; t: typeof FR; href: string };

const ctaLabel = (plan: Plan, t: typeof FR) =>
  plan.price === 0 ? t.startFree : SHOW_PRICES ? t.subscribe : t.cta.contact;

function Price({ plan, t, muted }: { plan: Plan; t: typeof FR; muted: string }) {
  if (plan.price > 0 && !SHOW_PRICES) {
    return <p className="font-display text-3xl font-bold tracking-tight">{t.onRequest}</p>;
  }
  return (
    <p>
      <span className="font-display text-5xl font-bold tracking-tight">
        {plan.price === 0 ? t.free : plan.price.toLocaleString(t.numberLocale)}
      </span>
      {plan.price > 0 && <span className={cn("ml-2 text-sm", muted)}>{t.perMonth}</span>}
    </p>
  );
}

function PlanColumn({ plan, t, href }: RowProps) {
  const dark = Boolean(plan.highlight);
  const muted = dark ? "text-on-ink-muted" : "text-text-muted";
  return (
    <article
      className={cn(
        "reveal flex flex-col rounded-[2rem] p-7 sm:p-9",
        dark ? "bg-ink text-on-ink shadow-lift" : "border border-border bg-surface",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold tracking-tight">{plan.name}</h3>
        {dark ? (
          <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">{t.popular}</span>
        ) : null}
      </div>
      <p className={cn("mt-1 text-sm font-medium", dark ? "text-sun" : "text-primary-ink")}>{plan.audience}</p>
      <p className={cn("mt-3 text-sm", muted)}>{plan.description}</p>
      <div className={cn("mt-8 border-b pb-8", dark ? "border-white/15" : "border-border")}>
        <Price plan={plan} t={t} muted={muted} />
      </div>
      <CheckList items={plan.features} onDark={dark} className="mt-8 flex-1" />
      <ButtonLink
        label={ctaLabel(plan, t)}
        href={href}
        variant={dark ? "primary" : "secondary"}
        className="mt-10 w-full"
      />
    </article>
  );
}

function ChainRow({ plan, t, href }: RowProps) {
  return (
    <article className="reveal grid gap-8 rounded-[2rem] border border-border bg-surface p-7 sm:p-9 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
      <div className="flex flex-col items-start">
        <h3 className="font-display text-2xl font-bold tracking-tight">{plan.name}</h3>
        <p className="mt-1 text-sm font-medium text-primary-ink">{plan.audience}</p>
        <p className="mt-3 text-sm text-text-muted">{plan.description}</p>
        <div className="mt-6">
          <Price plan={plan} t={t} muted="text-text-muted" />
        </div>
        <ButtonLink label={ctaLabel(plan, t)} href={href} variant="ink" className="mt-6 w-full sm:w-auto" />
      </div>
      <CheckList items={plan.features} className="grid content-center gap-x-8 gap-y-4 space-y-0 sm:grid-cols-2" />
    </article>
  );
}
