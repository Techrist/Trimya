import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import Image from "next/image";
import { Backdrop } from "./Backdrop";

/**
 * Primitives partagées des pages publiques. Elles posent le rythme commun
 * (largeur, titres, boutons) ; chaque page compose ensuite librement.
 */

/** Mêmes limites que la barre du menu (88rem, marges 12 px puis 20 px). */
export const CONTAINER = "mx-auto w-full max-w-[calc(88rem+2.5rem)] px-3 sm:px-5";

/** Bande de hero : pleine largeur, remonte sous le menu flottant. */
export const HERO_BAND =
  "stage relative isolate -mt-[4.75rem] overflow-hidden pt-[4.75rem]";
/** Mêmes marges et même largeur maximale que la barre du menu. */
export const HERO_GUTTER = "px-3 sm:px-5";
export const HERO_INNER = "mx-auto w-full max-w-[88rem]";

// ─── Lien-bouton (interne ou externe) ───────────────────────

export interface Cta {
  label: string;
  href: string;
}

export function ButtonLink({
  label,
  href,
  variant,
  size = "lg",
  arrow,
  className,
}: Cta & {
  variant?: "primary" | "ink" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  className?: string;
}) {
  const external = /^(https?:|mailto:)/.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {label}
      {(arrow ?? external) ? (
        <Icon
          aria-hidden
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          strokeWidth={2.4}
        />
      ) : null}
    </>
  );
  const classes = cn(buttonStyles({ variant, size }), "group", className);
  return external || href.startsWith("#") ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

// ─── Scène d'introduction de page ───────────────────────────

export function PageHero({
  title,
  description,
  primaryCta,
  secondaryCta,
  visual,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  /** Visuel à droite (desktop) ou sous le texte (mobile). */
  visual?: React.ReactNode;
}) {
  return (
    <section className={cn(HERO_BAND, HERO_GUTTER)}>
      {/* Voile plus dense à gauche, là où se trouve le texte. */}
      <Backdrop
        src="/images/hero.webp"
        priority
        veil="bg-white/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-white/95 lg:via-white/75 lg:to-white/20"
      />
      <div
        className={cn(
          HERO_INNER,
          visual
            ? "grid items-center gap-10 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-16"
            : "py-14 sm:py-20",
        )}
      >
          <div className={cn("rise", visual ? "pb-2 lg:pb-16" : "max-w-4xl")}>
            <h1
              className={cn(
                "font-bold leading-[1.02] tracking-[-0.03em]",
                visual
                  ? "text-[2.6rem] sm:text-6xl"
                  : "text-[2.6rem] sm:text-6xl lg:text-7xl",
              )}
            >
              {title}
            </h1>
            {description ? (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
                {description}
              </p>
            ) : null}
            {primaryCta || secondaryCta ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {primaryCta ? <ButtonLink {...primaryCta} arrow /> : null}
                {secondaryCta ? (
                  <ButtonLink {...secondaryCta} variant="secondary" />
                ) : null}
              </div>
            ) : null}
          </div>
          {visual ? <div className="rise rise-3 self-end">{visual}</div> : null}
      </div>
    </section>
  );
}

// ─── Titre de section, aligné à gauche (éditorial) ──────────

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

// ─── Liste cochée ───────────────────────────────────────────

export function CheckList({
  items,
  onDark = false,
  className,
}: {
  items: string[];
  onDark?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check
            aria-hidden
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              onDark ? "text-sun" : "text-primary-ink",
            )}
            strokeWidth={3}
          />
          <span
            className={cn(
              "text-sm leading-relaxed",
              onDark ? "text-on-ink" : "text-text",
            )}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ─── Liste de fonctionnalités groupées (sans cartes) ────────

export interface FeatureGroup {
  title: string;
  intro: string;
  items: { title: string; description: string }[];
}

export function FeatureGroups({ groups }: { groups: FeatureGroup[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {groups.map((group) => (
        <div
          key={group.title}
          className="reveal grid gap-6 py-10 lg:grid-cols-[18rem_1fr] lg:gap-14 lg:py-14"
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {group.title}
            </h3>
            <p className="mt-2 text-sm text-text-muted">{group.intro}</p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {group.items.map((item) => (
              <div
                key={item.title}
                className="group border-l-2 border-border pl-4 transition-colors hover:border-primary"
              >
                <dt className="font-semibold">{item.title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

// ─── Étapes en frise ────────────────────────────────────────

export function Steps({
  steps,
}: {
  steps: { title: string; description: string }[];
}) {
  return (
    <ol className="ml-5 grid gap-0 md:ml-0 md:grid-cols-3">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="reveal relative border-l border-dashed border-text-dim/40 pb-10 pl-8 last:pb-0 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-10 md:pt-10"
        >
          <span
            aria-hidden
            className={cn(
              "absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full font-display text-lg font-bold md:-top-5 md:left-0",
              i === steps.length - 1
                ? "bg-primary text-ink"
                : "border border-border bg-surface text-text shadow-soft",
            )}
          >
            {i + 1}
          </span>
          <h3 className="font-display text-xl font-bold tracking-tight">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

// ─── Accordéon de questions ─────────────────────────────────

export function FaqList({
  items,
  headingLevel = "h3",
}: {
  items: readonly { question: string; answer: string }[];
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-2xl border border-border bg-surface transition-shadow open:shadow-soft"
        >
          <summary className="flex items-start justify-between gap-4 rounded-2xl p-5 sm:px-6">
            <Heading className="font-sans text-base font-semibold">
              {item.question}
            </Heading>
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-elevated transition-[transform,background-color] group-open:rotate-45 group-open:bg-primary"
            >
              <Plus className="h-4 w-4" strokeWidth={2.4} />
            </span>
          </summary>
          <p className="px-5 pb-6 text-sm leading-relaxed text-text-muted sm:px-6 sm:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

// ─── Appel à l'action final ─────────────────────────────────

export function CTABand({
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryCta: Cta;
  secondaryCta?: Cta;
}) {
  return (
    <section className="relative isolate mt-16 overflow-hidden bg-ink text-on-ink sm:mt-24">
      {/* Photo : bandeau au-dessus du texte sur mobile, moitié droite ensuite.
          Le dégradé la fond dans le charbon, côté texte. */}
      <div
        aria-hidden
        className="relative aspect-[16/10] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[min(58%,64rem)]"
      >
        <Image
          src="/images/appel.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-[80%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent to-45% lg:bg-gradient-to-r lg:to-55%" />
      </div>
      <div className={cn(CONTAINER, "pb-14 pt-4 lg:flex lg:min-h-[30rem] lg:items-center lg:py-20")}>
        <div className="reveal max-w-2xl lg:max-w-[40%] xl:max-w-xl">
          <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base text-on-ink-muted sm:text-lg">
              {description}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-wrap">
            <ButtonLink {...primaryCta} arrow />
            {secondaryCta ? (
              <ButtonLink
                {...secondaryCta}
                variant="ghost"
                className="border border-white/25 text-on-ink hover:bg-white/10 hover:text-white"
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
