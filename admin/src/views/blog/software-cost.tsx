import Link from "next/link";
import { ArrowLeft, Check, Clock } from "lucide-react";
import { ArticleAside } from "@/components/public/ArticleAside";
import { CONTAINER, CTABand, FaqList } from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { BLOG_POSTS, formatDate } from "@/lib/blog";
import { ArticleCover } from "./ArticleCover";
import { JsonLd, blogPostGraph, breadcrumbList, faqPage } from "@/lib/jsonld";
import { formatPrice, plansFor } from "@/lib/site-plans";
import { cn } from "@/lib/cn";

/**
 * Article « Combien coûte un logiciel de gestion de salon de coiffure en
 * FCFA ? ». Les prix de Trimya viennent de `site-plans.ts` (source unique du
 * site) ; aucun prix de concurrent n'est cité, faute de source vérifiable.
 */

const POST = BLOG_POSTS.find((p) => p.key === "blogSoftwareCost")!;

/** Prix moyen d'une coupe pris comme exemple de calcul (le même que dans l'app). */
const CUT_PRICE = 2000;

const FR = {
  crumbBlog: "Blog",
  back: "Tous les articles",
  minutes: "min de lecture",
  intro:
    "Tu veux équiper ton salon d'un logiciel de gestion, mais personne ne t'annonce un prix clair en FCFA ? C'est normal : les éditeurs affichent rarement leurs tarifs, et beaucoup facturent en euros ou en dollars. Voici ce qui fait varier le prix, les trois grandes familles de solutions, les tarifs de Trimya et un calcul simple pour savoir si l'abonnement est rentable.",
  verdictTitle: "Le verdict en trois phrases",
  verdict: [
    "Un logiciel de salon se paie en général par abonnement mensuel, et l'écart de prix dépend surtout du nombre de coiffeurs et des fonctions incluses (réservation, statistiques, plusieurs salons).",
    "Avant de comparer, demande toujours la devise de facturation et le moyen de paiement : un tarif en euros ou en dollars varie avec le change et peut être difficile à payer sans carte bancaire internationale.",
    "Chez Trimya, un salon peut démarrer gratuitement, et les plans payants vont de 10 000 à 15 000 FCFA par mois pour un salon individuel.",
  ],
  tocTitle: "Dans cet article",
  summaryTitle: "En bref",
  summary: [
    "Ce qui fait le prix : nombre de coiffeurs, fonctions, nombre de salons, support.",
    "Trois familles : logiciel sur mesure, logiciel international en abonnement, solution locale en FCFA.",
    "Trimya : gratuit, puis 10 000 ou 15 000 FCFA/mois (salon), 25 000 ou 40 000 FCFA/mois (chaîne).",
    "Exemple : à 2 000 FCFA la coupe, le plan Standard est amorti avec 5 coupes par mois.",
  ],
  factorsTitle: "Ce qui fait varier le prix d'un logiciel de salon de coiffure",
  factorsIntro: "Quatre éléments expliquent presque tout l'écart entre deux offres :",
  factors: [
    { title: "Le nombre de coiffeurs", text: "Beaucoup d'offres se facturent par utilisateur ou par palier d'équipe. Un salon avec un seul coiffeur ne paie pas comme un salon de dix." },
    { title: "Les fonctions incluses", text: "Une carte de fidélité et un fichier client coûtent moins cher qu'un outil qui ajoute la réservation en ligne, les statistiques par coiffeur et la messagerie." },
    { title: "Le nombre de salons", text: "Gérer plusieurs adresses sous un même compte, avec un tableau de bord consolidé, relève presque toujours d'une offre « chaîne », plus chère." },
    { title: "Le support et l'installation", text: "Certaines offres facturent l'installation, la formation ou le support à part. D'autres les incluent dans l'abonnement : demande-le clairement." },
  ],
  familiesTitle: "Les trois familles de solutions",
  families: [
    {
      title: "Le logiciel développé sur mesure",
      text: "Un développeur ou une agence crée un outil pour ton salon. Tu obtiens exactement ce que tu demandes, mais tu paies un développement important au départ, puis la maintenance. C'est rarement adapté à un salon seul.",
    },
    {
      title: "Le logiciel international en abonnement",
      text: "Des plateformes pensées pour l'Europe ou l'Amérique du Nord. Elles sont complètes, mais souvent facturées en devises étrangères, avec un paiement par carte bancaire, et leurs fonctions (caisse, TVA, rendez-vous par SMS) ne correspondent pas toujours à la réalité d'un salon de quartier.",
    },
    {
      title: "La solution locale, en FCFA",
      text: "Un outil conçu pour les salons africains : tarifs en FCFA, paiement par Mobile Money ou virement, support par WhatsApp. C'est la famille de Trimya.",
    },
  ],
  trimyaTitle: "Combien coûte Trimya, en FCFA",
  trimyaIntro:
    "Voici les cinq plans actuels, par mois, sans engagement. Ils sont aussi détaillés sur la page Tarifs.",
  perMonth: "par mois",
  planCta: "Voir le détail des plans",
  calcTitle: "Un abonnement est-il rentable ? Un calcul simple",
  calcIntro:
    "Prenons une coupe à 2 000 FCFA, le prix utilisé comme exemple dans l'application. Le calcul est volontairement simple : combien de coupes faut-il pour payer l'abonnement ?",
  calcRows: (p: { name: string; price: number; cuts: number }[]) => p,
  calcCuts: "coupes par mois",
  calcNote:
    "Ce sont des coupes supplémentaires par rapport à ce que tu aurais fait sans l'outil, par exemple des clients qui reviennent plus souvent grâce à la coupe offerte. Ton résultat dépend de ton salon : prends tes propres chiffres.",
  checklistTitle: "Six questions à poser avant de choisir un logiciel",
  checklist: [
    "En quelle devise est facturé l'abonnement, et peut-il changer ?",
    "Comment puis-je payer : Mobile Money, virement, carte bancaire ?",
    "Y a-t-il un essai gratuit, et faut-il une carte bancaire pour le démarrer ?",
    "Que se passe-t-il si j'arrête : puis-je récupérer mes données clients ?",
    "Le support répond-il dans ma langue, sur un canal que j'utilise (WhatsApp) ?",
    "Mes clients doivent-ils installer une application, ou tout fonctionne-t-il dans le navigateur ?",
  ],
  faqTitle: "Questions fréquentes sur le prix d'un logiciel de salon",
  faq: [
    { question: "Existe-t-il un logiciel de gestion de salon de coiffure gratuit ?", answer: "Oui, certains proposent une formule gratuite limitée. Chez Trimya, le plan Découverte est gratuit : carte de fidélité avec QR code, jusqu'à 50 clients et 1 coiffeur." },
    { question: "Combien coûte Trimya pour un salon individuel ?", answer: "Le plan Découverte est gratuit, le plan Standard coûte 10 000 FCFA par mois et le plan Pro 15 000 FCFA par mois. Il n'y a aucun engagement." },
    { question: "Et pour une chaîne de salons ?", answer: "Entreprise Standard coûte 25 000 FCFA par mois (jusqu'à 5 salons) et Entreprise Pro 40 000 FCFA par mois (salons illimités)." },
    { question: "Comment payer l'abonnement ?", answer: "Par Mobile Money ou par virement. Les détails sont dans la FAQ de Trimya." },
    { question: "Y a-t-il un essai gratuit ?", answer: "Oui, une démo Pro gratuite de 14 jours, avec activation sous 24 heures et sans engagement." },
  ],
  keywords: ["logiciel salon de coiffure prix", "logiciel gestion salon de coiffure FCFA", "prix logiciel coiffeur", "abonnement Trimya", "carte de fidélité coiffeur", "salon de coiffure Afrique"],
  cta: {
    title: "Prêt à tester Trimya dans ton salon ?",
    text: "Plan gratuit pour démarrer, démo Pro de 14 jours, activation sous 24h, sans engagement.",
    demo: "Démarrer la démo",
    pricing: "Voir les tarifs",
  },
};

const EN: typeof FR = {
  crumbBlog: "Blog",
  back: "All articles",
  minutes: "min read",
  intro:
    "Want to equip your salon with management software, but nobody gives you a clear price in FCFA? That's normal: vendors rarely publish their rates, and many bill in euros or dollars. Here is what drives the price, the three main families of tools, Trimya's rates and a simple calculation to see whether a subscription pays for itself.",
  verdictTitle: "The verdict in three sentences",
  verdict: [
    "Salon software is usually paid by monthly subscription, and the price gap mostly depends on the number of barbers and the features included (booking, statistics, several salons).",
    "Before comparing, always ask about the billing currency and the payment method: a price in euros or dollars moves with the exchange rate and can be hard to pay without an international bank card.",
    "With Trimya, a salon can start for free, and paid plans run from 10,000 to 15,000 FCFA a month for a single salon.",
  ],
  tocTitle: "In this article",
  summaryTitle: "In short",
  summary: [
    "What sets the price: number of barbers, features, number of salons, support.",
    "Three families: custom-built software, international subscription software, local FCFA solutions.",
    "Trimya: free, then 10,000 or 15,000 FCFA/month (salon), 25,000 or 40,000 FCFA/month (chain).",
    "Example: at 2,000 FCFA a cut, the Standard plan pays for itself with 5 cuts a month.",
  ],
  factorsTitle: "What makes salon software prices vary",
  factorsIntro: "Four things explain almost all of the gap between two offers:",
  factors: [
    { title: "The number of barbers", text: "Many offers are billed per user or per team size. A one-barber salon doesn't pay what a ten-barber salon pays." },
    { title: "The features included", text: "A loyalty card and a client list cost less than a tool that adds online booking, stats per barber and messaging." },
    { title: "The number of salons", text: "Running several locations under one account, with a consolidated dashboard, almost always falls under a pricier “chain” offer." },
    { title: "Support and setup", text: "Some offers bill setup, training or support separately. Others include them in the subscription: ask clearly." },
  ],
  familiesTitle: "The three families of solutions",
  families: [
    {
      title: "Custom-built software",
      text: "A developer or an agency builds a tool for your salon. You get exactly what you ask for, but you pay a large development cost up front, then maintenance. It's rarely a fit for a single salon.",
    },
    {
      title: "International subscription software",
      text: "Platforms designed for Europe or North America. They are complete, but often billed in foreign currency, paid by bank card, and their features (till, VAT, SMS appointments) don't always match a neighbourhood salon.",
    },
    {
      title: "Local solutions, in FCFA",
      text: "A tool built for African salons: prices in FCFA, payment by Mobile Money or bank transfer, WhatsApp support. This is Trimya's family.",
    },
  ],
  trimyaTitle: "How much Trimya costs, in FCFA",
  trimyaIntro:
    "Here are the five current plans, per month, with no commitment. They are also detailed on the Pricing page.",
  perMonth: "per month",
  planCta: "See plan details",
  calcTitle: "Does a subscription pay for itself? A simple calculation",
  calcIntro:
    "Take a haircut at 2,000 FCFA, the price used as an example in the app. The calculation is deliberately simple: how many cuts does it take to pay for the subscription?",
  calcRows: (p) => p,
  calcCuts: "cuts a month",
  calcNote:
    "These are extra cuts compared with what you'd have done without the tool, for example clients who come back more often thanks to the free cut. Your result depends on your salon: use your own numbers.",
  checklistTitle: "Six questions to ask before choosing software",
  checklist: [
    "What currency is the subscription billed in, and can it change?",
    "How can I pay: Mobile Money, bank transfer, bank card?",
    "Is there a free trial, and do I need a bank card to start it?",
    "What happens if I stop: can I get my client data back?",
    "Does support answer in my language, on a channel I use (WhatsApp)?",
    "Do my clients have to install an app, or does everything work in the browser?",
  ],
  faqTitle: "Frequently asked questions about salon software prices",
  faq: [
    { question: "Is there free hair salon management software?", answer: "Yes, some tools offer a limited free plan. With Trimya, the Discovery plan is free: QR loyalty card, up to 50 clients and 1 barber." },
    { question: "How much does Trimya cost for a single salon?", answer: "The Discovery plan is free, the Standard plan costs 10,000 FCFA a month and the Pro plan 15,000 FCFA a month. There is no commitment." },
    { question: "And for a chain of salons?", answer: "Enterprise Standard costs 25,000 FCFA a month (up to 5 salons) and Enterprise Pro 40,000 FCFA a month (unlimited salons)." },
    { question: "How do I pay the subscription?", answer: "By Mobile Money or bank transfer. Details are in Trimya's FAQ." },
    { question: "Is there a free trial?", answer: "Yes, a free 14-day Pro demo, with activation within 24 hours and no commitment." },
  ],
  keywords: ["salon software price", "hair salon management software FCFA", "barber software cost", "Trimya subscription", "barber loyalty card", "African hair salon"],
  cta: {
    title: "Ready to try Trimya in your salon?",
    text: "Free plan to start, 14-day Pro demo, activation within 24h, no commitment.",
    demo: "Start the demo",
    pricing: "See pricing",
  },
};

const H2 = "font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl";
const P = "mt-4 text-base leading-relaxed text-text-muted sm:text-lg";

export function SoftwareCostArticleView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const c = POST.copy[locale];
  const url = path("blogSoftwareCost", locale);
  const plans = plansFor(locale);
  // Plans payants d'un salon individuel : coupes nécessaires pour amortir l'abonnement.
  const calc = plans
    .filter((p) => p.audience === plans[1].audience && p.price > 0)
    .map((p) => ({ name: p.name, price: p.price, cuts: Math.ceil(p.price / CUT_PRICE) }));
  const words = [
    t.intro,
    ...t.verdict,
    ...t.factors.map((f) => f.text),
    ...t.families.map((f) => f.text),
    t.trimyaIntro,
    t.calcIntro,
    t.calcNote,
    ...t.checklist,
    ...t.faq.map((f) => f.answer),
  ]
    .join(" ")
    .split(/\s+/).length;

  return (
    <>
      <JsonLd
        data={blogPostGraph({
          locale,
          url,
          title: c.title,
          description: c.excerpt,
          published: POST.published,
          image: POST.cover,
          keywords: t.keywords,
          wordCount: words,
          about: "client",
        })}
      />
      <JsonLd data={faqPage(t.faq)} />
      <JsonLd
        data={breadcrumbList(
          [
            { name: t.crumbBlog, path: path("blog", locale) },
            { name: c.title, path: url },
          ],
          locale,
        )}
      />

      <article className={cn(CONTAINER, "pt-10 sm:pt-14")}>
        <header className="max-w-4xl">
          <Link
            href={path("blog", locale)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text"
          >
            <ArrowLeft aria-hidden className="h-4 w-4" />
            {t.back}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary-ink">{c.tag}</p>
          <h1 className="mt-3 text-[2.2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-dim">
            <time dateTime={POST.published.slice(0, 10)}>{formatDate(POST.published, locale)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden className="h-4 w-4" />
              {c.readingMinutes} {t.minutes}
            </span>
          </p>
        </header>

        <ArticleCover post={POST} title={c.title} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,42rem)_20rem] lg:justify-between lg:gap-16">
          <div>
            <p className="text-lg leading-relaxed sm:text-xl">{t.intro}</p>

            <aside className="mt-8 rounded-[1.5rem] border border-border bg-sun-wash p-6">
              <h2 className="font-display text-lg font-bold">{t.summaryTitle}</h2>
              <ul className="mt-3 space-y-2">
                {t.summary.map((s) => (
                  <li key={s} className="flex gap-2.5 text-sm leading-relaxed sm:text-base">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary-ink" strokeWidth={3} />
                    {s}
                  </li>
                ))}
              </ul>
            </aside>

            <section className="mt-12 scroll-mt-28" id="verdict">
              <h2 className={H2}>{t.verdictTitle}</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-relaxed text-text-muted sm:text-lg">
                {t.verdict.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ol>
            </section>

            <section className="mt-12 scroll-mt-28" id="prix">
              <h2 className={H2}>{t.factorsTitle}</h2>
              <p className={P}>{t.factorsIntro}</p>
              <ul className="mt-5 space-y-5">
                {t.factors.map((f) => (
                  <li key={f.title}>
                    <h3 className="font-display text-lg font-bold">{f.title}</h3>
                    <p className="mt-1 leading-relaxed text-text-muted">{f.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12 scroll-mt-28" id="familles">
              <h2 className={H2}>{t.familiesTitle}</h2>
              <div className="mt-5 space-y-6">
                {t.families.map((f, i) => (
                  <div key={f.title}>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      {i + 1}. {f.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-text-muted">{f.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12 scroll-mt-28" id="tarifs-trimya">
              <h2 className={H2}>{t.trimyaTitle}</h2>
              <p className={P}>{t.trimyaIntro}</p>
              <ul className="mt-6 divide-y divide-border rounded-[1.5rem] border border-border bg-surface">
                {plans.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4">
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-sm text-text-muted">{p.audience}</p>
                    </div>
                    <p className="font-display text-lg font-bold">
                      {formatPrice(p.price, locale)}
                      {p.price > 0 ? (
                        <span className="ml-1.5 text-sm font-normal text-text-muted">{t.perMonth}</span>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <Link href={path("pricing", locale)} className="font-semibold underline underline-offset-4">
                  {t.planCta}
                </Link>
              </p>
            </section>

            <section className="mt-12 scroll-mt-28" id="rentabilite">
              <h2 className={H2}>{t.calcTitle}</h2>
              <p className={P}>{t.calcIntro}</p>
              <ul className="mt-5 space-y-2">
                {calc.map((r) => (
                  <li key={r.name} className="flex gap-3 text-base leading-relaxed sm:text-lg">
                    <Check aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-success" strokeWidth={3} />
                    <span>
                      <strong>{r.name}</strong> ({formatPrice(r.price, locale)}) : {r.cuts} {t.calcCuts}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-text-dim">{t.calcNote}</p>
            </section>

            <section className="mt-12 scroll-mt-28" id="questions">
              <h2 className={H2}>{t.checklistTitle}</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-relaxed text-text-muted sm:text-lg">
                {t.checklist.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </section>

            <section className="mt-12 scroll-mt-28" id="faq">
              <h2 className={cn(H2, "mb-6")}>{t.faqTitle}</h2>
              <FaqList items={t.faq} headingLevel="h3" />
            </section>
          </div>

          <ArticleAside
            tocTitle={t.tocTitle}
            items={[
              { id: "verdict", label: t.verdictTitle },
              { id: "prix", label: t.factorsTitle },
              { id: "familles", label: t.familiesTitle },
              { id: "tarifs-trimya", label: t.trimyaTitle },
              { id: "rentabilite", label: t.calcTitle },
              { id: "questions", label: t.checklistTitle },
              { id: "faq", label: t.faqTitle },
            ]}
            cta={{ title: t.cta.title, text: t.cta.text, label: t.cta.demo, href: path("contact", locale) }}
          />
        </div>
      </article>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: path("contact", locale) }}
        secondaryCta={{ label: t.cta.pricing, href: path("pricing", locale) }}
      />
    </>
  );
}
