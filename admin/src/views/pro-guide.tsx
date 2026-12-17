import Image from "next/image";
import { ArticleAside } from "@/components/public/ArticleAside";
import { CONTAINER, CTABand, PageHero } from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { GUIDE_SECTIONS, type Block } from "./pro-guide-content";

/** Guide d'utilisation de Trimya Pro : une page, toutes les fonctions du salon. */

const FR = {
  crumb: "Guide Pro",
  title: { before: "Guide d'utilisation de ", marked: "Trimya Pro" },
  intro:
    "Toutes les fonctions de l'application des salons, expliquées étape par étape avec des captures d'écran : scanner un client, valider une récompense, gérer l'équipe, les rendez-vous, les offres et les statistiques.",
  open: "Ouvrir Trimya Pro",
  seePricing: "Voir les tarifs",
  tocTitle: "Dans ce guide",
  asideCta: { title: "Prêt à essayer ?", text: "14 jours d'essai Pro, sans engagement.", label: "Démarrer la démo" },
  plansTitle: "Quel plan pour quelle fonction ?",
  plansHead: ["Fonction", "Découverte (gratuit)", "Standard", "Pro"],
  plansRows: [
    ["Scan QR, fiche client, récompenses, stats", "✔ (≤ 50 clients, 1 coiffeur)", "✔", "✔"],
    ["Messages et notifications aux clients", "—", "✔", "✔"],
    ["File d'attente « en route »", "—", "✔", "✔"],
    ["Rendez-vous en ligne, coupe à domicile", "—", "—", "✔"],
    ["Abonnement clients illimité", "—", "—", "✔"],
    ["Stats par coiffeur", "—", "—", "✔"],
  ],
  plansNote: "Standard : 10 000 FCFA/mois · Pro : 15 000 FCFA/mois. Plusieurs salons : plans Entreprise.",
  cta: { title: "Prêt à remplacer ta carte papier ?", text: "Démo gratuite de 14 jours · Activation sous 24h · Aucun engagement.", demo: "Démarrer la démo" },
};

const EN: typeof FR = {
  crumb: "Pro guide",
  title: { before: "How to use ", marked: "Trimya Pro" },
  intro:
    "Every feature of the salon app, explained step by step with screenshots: scan a client, validate a reward, manage your team, appointments, offers and statistics.",
  open: "Open Trimya Pro",
  seePricing: "See pricing",
  tocTitle: "In this guide",
  asideCta: { title: "Ready to try it?", text: "14-day Pro trial, no commitment.", label: "Start the demo" },
  plansTitle: "Which plan for which feature?",
  plansHead: ["Feature", "Discovery (free)", "Standard", "Pro"],
  plansRows: [
    ["QR scan, client profile, rewards, stats", "✔ (≤ 50 clients, 1 barber)", "✔", "✔"],
    ["Client messages and notifications", "—", "✔", "✔"],
    ["“On my way” queue", "—", "✔", "✔"],
    ["Online appointments, at-home haircuts", "—", "—", "✔"],
    ["Unlimited client subscription", "—", "—", "✔"],
    ["Stats per barber", "—", "—", "✔"],
  ],
  plansNote: "Standard: 10,000 FCFA/month · Pro: 15,000 FCFA/month. Several salons: Enterprise plans.",
  cta: { title: "Ready to replace your paper card?", text: "Free 14-day demo · Activation within 24h · No commitment.", demo: "Start the demo" },
};

/** Met en forme **gras** et *italique* d'un texte de contenu. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="text-text">{p.slice(2, -2)}</strong>
        ) : p.startsWith("*") ? (
          <em key={i}>{p.slice(1, -1)}</em>
        ) : (
          p
        ),
      )}
    </>
  );
}

/**
 * Captures de l'app en anglais (public/guide-pro/en/). Les écrans absents de
 * cette liste (scan, accueil, QR client) n'existent qu'en français.
 */
const EN_SHOTS = new Set(["client-fiche-bas", "client-fiche-haut", "clients-liste", "coiffeur-fiche", "coiffeurs-liste", "config-coiffeurs", "config-nouveau-coiffeur", "demandes-domicile", "horaires", "message-rapide", "messages-liste", "offre-nouvelle", "offres-liste", "profil-bas", "profil-equipe-langue", "profil-plan-horaires", "profil-recompense-apercu", "profil", "rdv-liste", "scanner-camera", "statistiques", "stats-par-coiffeur"]);

function BlockView({ block, locale }: { block: Block; locale: Locale }) {
  switch (block.k) {
    case "figs":
      return (
        <div className="my-6 flex flex-wrap gap-5">
          {block.f.map(([file, caption]) => (
            <figure key={file} className="w-44 sm:w-52">
              <Image
                src={`/guide-pro/${locale === "en" && EN_SHOTS.has(file) ? "en/" : ""}${file}.webp`}
                alt={caption}
                width={390}
                height={844}
                sizes="208px"
                className="h-auto w-full rounded-2xl border border-border shadow-soft"
              />
              <figcaption className="mt-2 text-center text-xs text-text-muted">{caption}</figcaption>
            </figure>
          ))}
        </div>
      );
    case "steps":
      return (
        <ol className="my-4 space-y-3">
          {block.s.map((s, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-text-muted">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sun text-xs font-bold text-ink">
                {i + 1}
              </span>
              <span><Rich text={s} /></span>
            </li>
          ))}
        </ol>
      );
    case "h":
      return <h3 className="font-display mt-8 text-xl font-bold tracking-tight">{block.t}</h3>;
    case "p":
      return <p className="my-3 leading-relaxed text-text-muted"><Rich text={block.t} /></p>;
    case "note":
      return (
        <p className="my-5 rounded-2xl bg-sun-wash p-4 text-sm leading-relaxed text-text-muted">
          <Rich text={block.t} />
        </p>
      );
  }
}

export function ProGuideView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const sections = GUIDE_SECTIONS[locale];
  const contact = path("contact", locale);
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("proGuide", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
        primaryCta={{ label: t.open, href: "https://pro.trimya.app" }}
        secondaryCta={{ label: t.seePricing, href: path("pricing", locale) }}
      />

      <div className={cn(CONTAINER, "grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,48rem)_20rem] lg:justify-between")}>
        <div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-border pb-10 pt-10 first:border-t-0 first:pt-0">
              <p className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">{s.plan}</p>
              <h2 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {i + 1}. {s.title}
              </h2>
              <p className="mt-3 leading-relaxed text-text-muted"><Rich text={s.intro} /></p>
              {s.blocks.map((b, j) => (
                <BlockView key={j} block={b} locale={locale} />
              ))}
            </section>
          ))}

          <section id="plans" className="scroll-mt-28 border-t border-border pt-10">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{t.plansTitle}</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-surface">
                  <tr>
                    {t.plansHead.map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.plansRows.map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((c, k) => (
                        <td key={k} className={k === 0 ? "px-4 py-3 font-medium" : "px-4 py-3 text-text-muted"}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-text-muted">{t.plansNote}</p>
          </section>
        </div>

        <ArticleAside
          tocTitle={t.tocTitle}
          items={[...sections.map((s, i) => ({ id: s.id, label: `${i + 1}. ${s.title}` })), { id: "plans", label: t.plansTitle }]}
          cta={{ ...t.asideCta, href: contact }}
        />
      </div>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: contact }}
        secondaryCta={{ label: t.open, href: "https://pro.trimya.app" }}
      />
    </>
  );
}

