import Link from "next/link";
import {
  ButtonLink,
  CONTAINER,
  CTABand,
  FaqList,
  PageHero,
} from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { FAQ } from "@/lib/faq";
import { FAQ_EN } from "@/lib/faq-en";
import { JsonLd, breadcrumbList, faqPage } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

const FR = {
  crumb: "Questions fréquentes",
  title: { before: "Tout savoir ", marked: "sur Trimya" },
  intro: "La carte de fidélité pour salons de coiffure et barbiers : fonctionnement, tarifs, activation de ton salon et protection des données.",
  other: "Autre question ?",
  delay: "Réponse sous 24h ouvrées.",
  write: "Écris-nous",
  pricing: "Consulte nos tarifs",
  cta: { title: "Prêt à remplacer ta carte papier ?", text: "Essai Pro gratuit de 14 jours, activation sous 24h, sans engagement.", demo: "Démarrer la démo", seePricing: "Voir les tarifs" },
};

const EN: typeof FR = {
  crumb: "FAQ",
  title: { before: "Everything about ", marked: "Trimya" },
  intro: "The loyalty card for barbershops and hair salons: how it works, pricing, activating your salon and data protection.",
  other: "Another question?",
  delay: "Reply within 24 business hours.",
  write: "Write to us",
  pricing: "See our pricing",
  cta: { title: "Ready to replace your paper card?", text: "14-day free Pro trial, activation within 24h, no commitment.", demo: "Start the demo", seePricing: "See pricing" },
};

export function FaqView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const items = locale === "en" ? FAQ_EN : FAQ;
  const contact = path("contact", locale);
  const pricing = path("pricing", locale);
  return (
    <>
      <JsonLd data={faqPage(items)} />
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("faq", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
      />

      <section className={cn(CONTAINER, "grid gap-10 pt-14 sm:pt-20 lg:grid-cols-[18rem_1fr] lg:gap-16")}>
        <aside className="order-last lg:order-first lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] bg-ink p-7 text-on-ink">
            <p className="font-display text-2xl font-bold">{t.other}</p>
            <p className="mt-2 text-sm text-on-ink-muted">{t.delay}</p>
            <ButtonLink label={t.write} href={contact} size="md" arrow className="mt-6 w-full" />
            <Link href={pricing} className="mt-4 inline-block text-sm underline underline-offset-4">
              {t.pricing}
            </Link>
          </div>
        </aside>
        <FaqList items={items} headingLevel="h2" />
      </section>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: contact }}
        secondaryCta={{ label: t.cta.seePricing, href: pricing }}
      />
    </>
  );
}
