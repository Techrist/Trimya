import { PageHero, CONTAINER } from "./primitives";
import { LegalToc } from "./LegalToc";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routes";

/**
 * Layout commun aux pages légales (Privacy, CGU, CGU Pro) : sommaire collant
 * à gauche, colonne de lecture confortable à droite.
 */
export function LegalLayout({
  locale,
  title,
  updatedAt,
  children,
}: {
  locale: Locale;
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        title={title}
        description={`${locale === "fr" ? "Dernière mise à jour : " : "Last updated: "}${updatedAt}`}
      />
      <div
        className={cn(
          CONTAINER,
          "grid gap-6 py-10 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12",
        )}
      >
        <LegalToc label={locale === "fr" ? "Sommaire" : "Contents"} />
        <article
          id="document-legal"
          className="prose-legal min-w-0 rounded-[2rem] border border-border bg-surface p-5 sm:p-12"
        >
          <div className="max-w-[70ch]">{children}</div>
        </article>
      </div>
    </>
  );
}
