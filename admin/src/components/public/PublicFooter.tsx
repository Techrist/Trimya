import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { Brand } from "@/components/Brand";
import { Backdrop } from "./Backdrop";
import { CONTAINER } from "./primitives";
import { SOCIALS } from "./social";
import { path, type Locale, type RouteKey } from "@/i18n/routes";

/** Footer global trimya.app : produit, entreprise, légal, contact. */

const COPY = {
  fr: { product: "Produit", company: "Entreprise", legal: "Légal", clients: "Pour les clients", salons: "Pour les salons", chains: "Pour les chaînes", pricing: "Tarifs", faq: "Questions fréquentes", sales: "Contact commercial", blog: "Blog", proGuide: "Guide Pro", privacy: "Politique de confidentialité", terms: "CGU Client", proTerms: "CGU Pro", motto: "La fidélité, à la vitesse d'une coupe.", city: "Yaoundé, Cameroun", rights: "Tous droits réservés.", follow: "Suis-nous", on: "sur", madeBy: "Conçu par" },
  en: { product: "Product", company: "Company", legal: "Legal", clients: "For clients", salons: "For salons", chains: "For chains", pricing: "Pricing", faq: "FAQ", sales: "Sales contact", blog: "Blog", proGuide: "Pro guide", privacy: "Privacy Policy", terms: "Client Terms", proTerms: "Pro Terms", motto: "Loyalty at the speed of a haircut.", city: "Yaoundé, Cameroon", rights: "All rights reserved.", follow: "Follow us", on: "on", madeBy: "Built by" },
};

function columns(locale: Locale) {
  const t = COPY[locale];
  const page = (key: RouteKey & keyof typeof t) => ({ href: path(key, locale), label: t[key] });
  return [
    { title: t.product, links: [page("clients"), page("salons"), page("chains"), page("proGuide"), page("pricing"), page("faq")] },
    {
      title: t.company,
      links: [
        page("blog"),
        { href: path("contact", locale), label: t.sales },
        { href: "mailto:contact@trimya.app", label: "contact@trimya.app" },
        { href: "https://wa.me/237692979345", label: "WhatsApp" },
      ],
    },
    { title: t.legal, links: [page("privacy"), page("terms"), page("proTerms")] },
  ];
}

const LINK =
  "inline-block py-1 text-sm text-on-ink-muted transition-colors hover:text-white";

export function PublicFooter({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-on-ink">
      <Backdrop src="/images/footer.webp" className="object-right" />
      <div className={CONTAINER}>
        {/* Le filet sépare le pied de page de l'appel à l'action. */}
        <div className="border-t border-white/10 py-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div className="col-span-full lg:col-span-1">
              <Brand onDark href={path("home", locale)} />
              <p className="font-display mt-6 max-w-xs text-2xl font-bold leading-tight">
                {t.motto}
              </p>
              <p className="mt-3 text-sm text-on-ink-muted">{t.city}</p>
              <div className="mt-6">
                <p className="text-sm font-semibold text-sun">{t.follow}</p>
                <ul className="mt-3 flex gap-3">
                  {SOCIALS.map(({ name, href, Icon }) => (
                    <li key={name}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Trimya ${t.on} ${name}`}
                        title={`@trimya.app ${t.on} ${name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-on-ink transition-colors hover:bg-white hover:text-ink"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {columns(locale).map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-sm font-semibold text-sun">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {/^(https?:|mailto:)/.test(l.href) ? (
                        <a
                          href={l.href}
                          target={l.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className={`${LINK} break-words [overflow-wrap:anywhere]`}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className={LINK}>
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-on-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Trimya. {t.rights} {t.madeBy}{" "}
              <a
                href="https://www.christiantenimko.com/"
                target="_blank"
                rel="noopener"
                className="font-semibold text-on-ink underline underline-offset-2 hover:text-white"
              >
                Christian Tenimko
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href="https://wa.me/237692979345"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 hover:text-white"
              >
                <MessageCircle aria-hidden className="h-4 w-4" />
                +237 692 979 345
              </a>
              <a
                href="mailto:contact@trimya.app"
                className="inline-flex items-center gap-1.5 py-1 hover:text-white"
              >
                <Mail aria-hidden className="h-4 w-4" />
                contact@trimya.app
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
