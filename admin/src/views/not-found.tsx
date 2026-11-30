import { PageHero } from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";

const COPY = {
  fr: { before: "Cette page s'est fait ", marked: "couper", text: "L'adresse n'existe pas ou a changé. Repars de l'accueil ou écris-nous.", home: "Retour à l'accueil", contact: "Nous contacter" },
  en: { before: "This page got ", marked: "trimmed", text: "This address does not exist or has changed. Head back home or write to us.", home: "Back to home", contact: "Contact us" },
};

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <div className="pb-16">
      <PageHero
        title={
          <>
            {t.before}
            <span className="marker">{t.marked}</span>
          </>
        }
        description={t.text}
        primaryCta={{ label: t.home, href: path("home", locale) }}
        secondaryCta={{ label: t.contact, href: path("contact", locale) }}
      />
    </div>
  );
}
