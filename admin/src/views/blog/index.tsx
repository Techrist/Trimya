import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { CONTAINER, CTABand, PageHero } from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { BLOG_POSTS, formatDate, postHref } from "@/lib/blog";
import { SHOW_PRICES } from "@/lib/site-plans";
import { JsonLd, blogIndex, breadcrumbList } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

const FR = {
  name: "Le blog Trimya",
  crumb: "Blog",
  title: { before: "Le blog ", marked: "Trimya" },
  intro:
    "Guides vidéo, conseils et nouveautés pour les salons de coiffure et les barbiers : fidéliser ses clients, gérer son équipe et tirer le meilleur de Trimya.",
  read: "Lire l'article",
  minutes: "min de lecture",
  video: "Vidéo",
  cta: {
    title: "Ta carte de fidélité, sans papier.",
    text: "Essai Pro gratuit de 14 jours, activation sous 24h, sans engagement.",
    demo: "Démarrer la démo",
    pricing: "Voir les tarifs",
  },
};

const EN: typeof FR = {
  name: "The Trimya blog",
  crumb: "Blog",
  title: { before: "The Trimya ", marked: "blog" },
  intro:
    "Video guides, tips and news for barbershops and hair salons: keeping clients coming back, running your team and getting the most out of Trimya.",
  read: "Read the article",
  minutes: "min read",
  video: "Video",
  cta: {
    title: "Your loyalty card, without the paper.",
    text: "14-day free Pro trial, activation within 24h, no commitment.",
    demo: "Start the demo",
    pricing: "See pricing",
  },
};

export function BlogIndexView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const posts = BLOG_POSTS.filter((p) => SHOW_PRICES || p.key !== "blogSoftwareCost").map((post) => ({ post, c: post.copy[locale], href: postHref(post, locale) }));
  return (
    <>
      <JsonLd
        data={blogIndex(
          posts.map(({ post, c, href }) => ({
            url: href,
            title: c.title,
            excerpt: c.excerpt,
            published: post.published,
            image: post.cover,
          })),
          locale,
          t.name,
        )}
      />
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("blog", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
      />

      <section className={cn(CONTAINER, "pt-14 sm:pt-20")}>
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map(({ post, c, href }) => (
            <li key={post.key}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-surface shadow-soft transition-shadow hover:shadow-lg sm:flex-row">
                <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-ink sm:w-44">
                  <Image
                    src={post.cover}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 11rem, 100vw"
                    style={post.coverPosition ? { objectPosition: post.coverPosition } : undefined}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {post.video ? (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-semibold text-white">
                      <PlayCircle aria-hidden className="h-3.5 w-3.5" />
                      {t.video}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
                    {c.tag}
                  </p>
                  <h2 className="font-display mt-2 text-xl font-bold leading-snug tracking-tight">
                    <Link href={href} className="after:absolute after:inset-0">
                      {c.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{c.excerpt}</p>
                  <p className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-text-dim">
                    <time dateTime={post.published.slice(0, 10)}>{formatDate(post.published, locale)}</time>
                    <span className="inline-flex items-center gap-1 font-semibold text-text">
                      {t.read}
                      <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: path("contact", locale) }}
        secondaryCta={{ label: t.cta.pricing, href: path("pricing", locale) }}
      />
    </>
  );
}
