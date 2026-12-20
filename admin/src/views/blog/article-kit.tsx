import Link from "next/link";
import { ArrowLeft, Check, Clock } from "lucide-react";
import { ArticleAside } from "@/components/public/ArticleAside";
import { CONTAINER, CTABand, FaqList } from "@/components/public/primitives";
import { path, type Locale, type RouteKey } from "@/i18n/routes";
import { BLOG_POSTS, formatDate } from "@/lib/blog";
import { ArticleCover } from "./ArticleCover";
import { JsonLd, blogPostGraph, breadcrumbList, faqPage } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

/**
 * Gabarit des articles de blog pilotés par les données : un article = un
 * fichier de contenu dans views/blog/articles/ (voir docs/blog-playbook.md).
 * Les articles plus anciens ont leur propre vue (scan-qr, client-benefits,
 * software-cost) et ne passent pas par ici.
 */

export type ArticleBlock =
  | { k: "p"; t: string }
  | { k: "h3"; t: string }
  | { k: "ul"; items: string[] }
  | { k: "ol"; items: string[] }
  | { k: "table"; head: string[]; rows: string[][] };

export interface ArticleSection {
  id: string;
  title: string;
  blocks: ArticleBlock[];
}

export interface ArticleContent {
  intro: string;
  summary: string[];
  sections: ArticleSection[];
  /** Étapes pas à pas (HowTo) : facultatif, pour les articles tutoriels. */
  howTo?: { name: string; totalTime: string; steps: { name: string; text: string }[] };
  faq: { question: string; answer: string }[];
  keywords: string[];
  cta: { title: string; text: string; label: string; href: string; secondaryLabel: string; secondaryRoute: RouteKey };
}

const UI = {
  fr: { crumbBlog: "Blog", back: "Tous les articles", minutes: "min de lecture", toc: "Dans cet article", summary: "En bref", faq: "Questions fréquentes" },
  en: { crumbBlog: "Blog", back: "All articles", minutes: "min read", toc: "In this article", summary: "In short", faq: "Frequently asked questions" },
};

const H2 = "font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl";

/** Texte d'un bloc, pour le décompte des mots. */
function blockText(b: ArticleBlock): string[] {
  if (b.k === "ul" || b.k === "ol") return b.items;
  if (b.k === "table") return [...b.head, ...b.rows.flat()];
  return [b.t];
}

function Block({ b }: { b: ArticleBlock }) {
  switch (b.k) {
    case "p":
      return <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">{b.t}</p>;
    case "h3":
      return <h3 className="font-display mt-7 text-xl font-bold tracking-tight">{b.t}</h3>;
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-text-muted sm:text-lg">
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-text-muted sm:text-lg">
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm leading-relaxed sm:text-base">
            <thead className="bg-sun-wash">
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-border align-top">
                  <th scope="row" className="px-4 py-3 font-semibold">
                    {label}
                  </th>
                  {cells.map((c, i) => (
                    <td key={i} className="px-4 py-3 text-text-muted">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ArticleView({
  locale,
  postKey,
  content,
  about = "pro",
}: {
  locale: Locale;
  postKey: RouteKey;
  content: ArticleContent;
  about?: "pro" | "client";
}) {
  const post = BLOG_POSTS.find((p) => p.key === postKey)!;
  const ui = UI[locale];
  const c = post.copy[locale];
  const url = path(postKey, locale);
  const words = [
    content.intro,
    ...content.sections.flatMap((s) =>
      s.blocks.flatMap(blockText),
    ),
    ...content.faq.map((f) => f.answer),
  ]
    .join(" ")
    .split(/\s+/).length;
  const cta = content.cta;

  return (
    <>
      <JsonLd
        data={blogPostGraph({
          locale,
          url,
          title: c.title,
          description: c.excerpt,
          published: post.published,
          image: post.cover,
          keywords: content.keywords,
          wordCount: words,
          about,
          howTo: content.howTo,
        })}
      />
      <JsonLd data={faqPage(content.faq)} />
      <JsonLd
        data={breadcrumbList(
          [
            { name: ui.crumbBlog, path: path("blog", locale) },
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
            {ui.back}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary-ink">{c.tag}</p>
          <h1 className="mt-3 text-[2.2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-dim">
            <time dateTime={post.published.slice(0, 10)}>{formatDate(post.published, locale)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden className="h-4 w-4" />
              {c.readingMinutes} {ui.minutes}
            </span>
          </p>
        </header>

        <ArticleCover post={post} title={c.title} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,42rem)_20rem] lg:justify-between lg:gap-16">
          <div>
            <p className="text-lg leading-relaxed sm:text-xl">{content.intro}</p>

            <aside className="mt-8 rounded-[1.5rem] border border-border bg-sun-wash p-6">
              <h2 className="font-display text-lg font-bold">{ui.summary}</h2>
              <ul className="mt-3 space-y-2">
                {content.summary.map((s) => (
                  <li key={s} className="flex gap-2.5 text-sm leading-relaxed sm:text-base">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary-ink" strokeWidth={3} />
                    {s}
                  </li>
                ))}
              </ul>
            </aside>

            {content.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
                <h2 className={H2}>{s.title}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} b={b} />
                ))}
              </section>
            ))}

            <section id="faq" className="mt-12 scroll-mt-28">
              <h2 className={cn(H2, "mb-6")}>{ui.faq}</h2>
              <FaqList items={content.faq} headingLevel="h3" />
            </section>
          </div>

          <ArticleAside
            tocTitle={ui.toc}
            items={[...content.sections.map((s) => ({ id: s.id, label: s.title })), { id: "faq", label: ui.faq }]}
            cta={{ title: cta.title, text: cta.text, label: cta.label, href: cta.href }}
          />
        </div>
      </article>

      <CTABand
        title={cta.title}
        description={cta.text}
        primaryCta={{ label: cta.label, href: cta.href }}
        secondaryCta={{ label: cta.secondaryLabel, href: path(cta.secondaryRoute, locale) }}
      />
    </>
  );
}
