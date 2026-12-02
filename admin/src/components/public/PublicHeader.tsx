"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "@/components/Brand";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { path, translatedPath, type Locale } from "@/i18n/routes";

/**
 * Header global des pages publiques : barre flottante claire, collée en haut.
 * Sur mobile, un panneau plein écran (fermeture par Échap ou au clic).
 */

const NAV_KEYS = ["clients", "salons", "map", "chains", "pricing", "contact"] as const;

const COPY = {
  fr: {
    nav: { clients: "Pour les clients", salons: "Pour les salons", map: "Trouver un salon", chains: "Chaînes", pricing: "Tarifs", contact: "Contact" },
    openApp: "Ouvrir l'app",
    start: "Démarrer",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    main: "Principale",
    mobile: "Mobile",
    clientApp: "Ouvrir Trimya (clients)",
    proApp: "Ouvrir Trimya Pro",
    switchLabel: "English version",
  },
  en: {
    nav: { clients: "For clients", salons: "For salons", map: "Find a salon", chains: "Chains", pricing: "Pricing", contact: "Contact" },
    openApp: "Open the app",
    start: "Get started",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    main: "Main",
    mobile: "Mobile",
    clientApp: "Open Trimya (clients)",
    proApp: "Open Trimya Pro",
    switchLabel: "Version française",
  },
};

export function PublicHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = COPY[locale];
  const other: Locale = locale === "fr" ? "en" : "fr";
  const NAV = NAV_KEYS.map((key) => ({ href: path(key, locale), label: t.nav[key] }));
  // Chemin pour lequel le menu est ouvert : il se referme dès qu'on navigue.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    // Le passage en largeur desktop referme le menu.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onWide = () => desktop.matches && setOpenOn(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-4 rounded-full border border-border/80 bg-surface pl-4 pr-2.5 shadow-soft sm:pl-6">
        <Brand href={path("home", locale)} />

        <nav aria-label={t.main} className="hidden items-center gap-1 lg:flex">
          {NAV.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-surface-elevated text-text"
                    : "text-text-muted hover:text-text",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Même page dans l'autre langue. Rechargement complet voulu :
              la langue du document change. */}
          <a
            href={translatedPath(pathname, other)}
            hrefLang={other}
            lang={other}
            aria-label={t.switchLabel}
            title={t.switchLabel}
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-border px-3 text-sm font-semibold uppercase transition-colors hover:border-text-dim"
          >
            {other}
          </a>
          <a
            href="https://app.trimya.app"
            className={cn(
              buttonStyles({ variant: "ghost" }),
              "hidden xl:inline-flex",
            )}
          >
            {t.openApp}
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </a>
          <Link
            href={path("contact", locale)}
            className={cn(buttonStyles({ variant: "primary" }), "hidden sm:inline-flex")}
          >
            {t.start}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.closeMenu : t.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-on-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="menu-in mx-auto mt-2 flex max-h-[calc(100dvh-6rem)] max-w-[88rem] flex-col overflow-y-auto rounded-[2rem] border border-border bg-surface p-4 shadow-lift lg:hidden"
        >
          <nav aria-label={t.mobile}>
            {NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpenOn(null)}
                aria-current={pathname === link.href ? "page" : undefined}
                className="font-display flex items-center justify-between border-b border-border px-2 py-4 text-2xl font-bold tracking-tight aria-[current=page]:text-primary-ink"
              >
                {link.label}
                {pathname === link.href ? (
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-primary" />
                ) : null}
              </Link>
            ))}
          </nav>
          <div className="mt-5 grid gap-2">
            <Link
              href={path("contact", locale)}
              onClick={() => setOpenOn(null)}
              className={buttonStyles({ size: "lg" })}
            >
              {t.start}
            </Link>
            <a href="https://app.trimya.app" className={buttonStyles({ variant: "secondary", size: "lg" })}>
              {t.clientApp}
            </a>
            <a href="https://pro.trimya.app" className={buttonStyles({ variant: "secondary", size: "lg" })}>
              {t.proApp}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
