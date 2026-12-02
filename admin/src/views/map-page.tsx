import { MapFinder } from "@/components/map/MapFinder";
import { CONTAINER } from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

const TEXT = {
  fr: {
    crumb: "Trouver un salon",
    title: "Trouve un salon Trimya près de chez toi",
    intro:
      "Les salons de coiffure et barbiers qui utilisent Trimya, classés par avis de clients. Cherche une ville ou utilise ta position, puis lance l'itinéraire dans Google Maps ou Waze. Tu ne crées un compte que pour réserver ou cumuler tes points.",
  },
  en: {
    crumb: "Find a salon",
    title: "Find a Trimya salon near you",
    intro:
      "Barbershops and hair salons that use Trimya, ranked by customer reviews. Search a city or use your location, then start directions in Google Maps or Waze. You only create an account to book or collect loyalty points.",
  },
};

export function MapPageView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("map", locale) }], locale)} />
      <section className={cn(CONTAINER, "py-12 sm:py-16")}>
        <h1 className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-5xl">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-text-muted">{t.intro}</p>
        <div className="mt-10">
          <MapFinder locale={locale} />
        </div>
      </section>
    </>
  );
}
