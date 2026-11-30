import type { Locale } from "@/i18n/routes";
import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";

/** Structure des pages publiques : lien d'évitement, menu, contenu, pied. */
export function PublicShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-on-ink"
      >
        {locale === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      <PublicHeader locale={locale} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <PublicFooter locale={locale} />
    </div>
  );
}
