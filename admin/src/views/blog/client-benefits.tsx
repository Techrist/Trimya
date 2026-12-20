import Link from "next/link";
import { ArrowLeft, Check, Clock } from "lucide-react";
import { ArticleAside } from "@/components/public/ArticleAside";
import { CONTAINER, CTABand, FaqList } from "@/components/public/primitives";
import { path, type Locale } from "@/i18n/routes";
import { BLOG_POSTS, formatDate } from "@/lib/blog";
import { ArticleCover } from "./ArticleCover";
import { JsonLd, blogPostGraph, breadcrumbList, faqPage } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

/**
 * Article « Carte de fidélité coiffeur sur téléphone : 6 avantages pour le
 * client ». Chaque avantage décrit une fonction qui existe dans l'app client
 * (voir views/clients.tsx et lib/faq.ts). Les fonctions que le salon active
 * lui-même (réservation, coupe à domicile) sont présentées comme telles.
 */

const POST = BLOG_POSTS.find((p) => p.key === "blogClientBenefits")!;

const FR = {
  crumbBlog: "Blog",
  back: "Tous les articles",
  minutes: "min de lecture",
  intro:
    "Tu as déjà perdu ta carte de fidélité du coiffeur, ou découvert qu'elle était restée dans le pantalon de la veille ? Avec Trimya, la carte vit dans ton téléphone : ton coiffeur scanne ton QR code, le compteur monte, et ta coupe offerte arrive toute seule. Voici les six avantages concrets pour toi, le client.",
  tocTitle: "Dans cet article",
  summaryTitle: "En bref",
  summary: [
    "Ta carte est un QR code dans ton téléphone : impossible de l'oublier à la maison.",
    "4 coupes payées, la 5ᵉ offerte (ou le seuil choisi par ton salon), avec une notification.",
    "Moins d'attente : réservation en ligne et « Je suis en route » quand ton salon les propose.",
    "Tu choisis ton coiffeur grâce aux notes et à la carte des salons.",
    "L'app est gratuite, sans téléchargement, et l'inscription prend 30 secondes.",
    "Tes données restent privées : email et prénom, rien d'autre.",
  ],
  benefitsTitle: "Les 6 avantages de la carte de fidélité coiffeur sur téléphone",
  benefits: [
    {
      title: "Une carte qui ne se perd plus",
      text: "Ton QR code Trimya est dans ton téléphone, que tu as presque toujours sur toi. Il ne se mouille pas, ne se plie pas et ne reste pas dans un tiroir. Il est personnel et ne reste valable que 60 secondes, donc une capture d'écran envoyée à un ami ne sert à rien.",
    },
    {
      title: "Une coupe offerte qui se débloque toute seule",
      text: "À chaque coupe payée, le salon scanne ton QR code et ton compteur monte. Par défaut, 4 coupes sont payées et la 5ᵉ est offerte : chaque salon peut choisir son propre seuil, de 1 à 20 coupes. Dès que ta coupe gratuite est débloquée, tu reçois une notification. Personne ne compte à ta place, et personne ne peut oublier.",
    },
    {
      title: "Moins d'attente, moins d'allers-retours",
      text: "Quand ton salon propose la réservation en ligne, tu choisis ton créneau et ton service en quelques appuis : coupe, barbe, coupe avec barbe, coloration. Avec « Je suis en route », tu signales ton arrivée et le salon prépare ton poste. Tu peux aussi écrire à ton salon pour confirmer un horaire ou prévenir d'un retard.",
    },
    {
      title: "Un coiffeur choisi en confiance",
      text: "Après chaque coupe, tu peux donner de 1 à 5 étoiles et laisser un commentaire. Ces notes aident les autres clients à choisir. Pour trouver un salon près de chez toi, il y a aussi la carte des salons Trimya.",
    },
    {
      title: "Gratuit, sans téléchargement, en 30 secondes",
      text: "L'app est gratuite, sans abonnement ni achat dans l'application. Elle s'ouvre dans le navigateur de ton téléphone et peut s'ajouter à ton écran d'accueil comme une application. Pour t'inscrire, tu donnes ton email, tu saisis le code à 6 chiffres reçu dans ta boîte, puis ton prénom : il n'y a pas de mot de passe à retenir.",
    },
    {
      title: "Des données qui restent privées",
      text: "Trimya ne collecte que ton adresse email et ton prénom, ce qu'il faut pour t'identifier auprès du salon. Il n'y a ni publicité, ni revente de données, ni suivi. Tes échanges sont chiffrés et tes données sont hébergées en Europe.",
    },
  ],
  extraTitle: "Et chez toi ? La coupe à domicile",
  extra:
    "Certains salons proposent aussi la coupe à domicile : tu demandes à ton coiffeur préféré de venir chez toi, ce qui est pratique les jours chargés. Comme la réservation en ligne, c'est une fonction que le salon active de son côté : demande-lui s'il la propose.",
  howTitle: "Comment commencer, en trois étapes",
  how: [
    "Ouvre app.trimya.app sur ton téléphone.",
    "Connecte-toi avec ton email, le code à 6 chiffres et ton prénom.",
    "Présente ton QR code au salon à chaque coupe : le compteur monte tout seul.",
  ],
  howNames: ["Ouvrir Trimya", "Se connecter", "Présenter son QR code"],
  askTitle: "Mon coiffeur n'utilise pas Trimya, que faire ?",
  ask: "Parles-en à ton coiffeur. Un salon peut démarrer gratuitement avec le plan Découverte, et l'activation de Trimya Pro prend moins de 24 heures. Un essai Pro de 14 jours est offert à l'activation.",
  faqTitle: "Questions fréquentes des clients",
  faq: [
    { question: "L'application Trimya est-elle gratuite pour le client ?", answer: "Oui. Trimya est gratuite pour les clients, sans abonnement ni achat dans l'application. Trimya ne facture jamais directement le client." },
    { question: "Faut-il télécharger une application pour avoir ma carte de fidélité ?", answer: "Non. Trimya fonctionne directement dans le navigateur de ton téléphone et peut être installée sur l'écran d'accueil. Des versions App Store et Google Play sont prévues mais pas encore disponibles." },
    { question: "Comment fonctionne la coupe offerte ?", answer: "Le salon scanne ton QR code à chaque coupe payée. Par défaut, la 5ᵉ coupe est offerte après 4 coupes payées, et tu reçois une notification quand elle est débloquée. Chaque salon peut choisir son propre seuil, de 1 à 20 coupes." },
    { question: "Quelles données Trimya collecte-t-il sur moi ?", answer: "Ton adresse email et ton prénom, rien de plus. Il n'y a ni publicité, ni revente de données, ni suivi, et les données sont hébergées en Europe." },
    { question: "Puis-je réserver une coupe avec Trimya ?", answer: "Oui, si ton salon propose la réservation en ligne : tu choisis ton créneau et ton service (coupe, barbe, coloration). Cette fonction est activée par le salon." },
  ],
  keywords: ["carte de fidélité coiffeur", "carte de fidélité digitale", "carte de fidélité téléphone", "coupe offerte", "QR code fidélité", "application coiffeur client", "Trimya"],
  cta: {
    title: "Ta carte de fidélité, sans papier.",
    text: "Ouvre Trimya et présente ton QR code à ton prochain passage au salon.",
    demo: "Ouvrir Trimya",
    pricing: "Voir les fonctionnalités",
  },
};

const EN: typeof FR = {
  crumbBlog: "Blog",
  back: "All articles",
  minutes: "min read",
  intro:
    "Ever lost your barber's loyalty card, or found it still in yesterday's trousers? With Trimya, the card lives on your phone: your barber scans your QR code, the counter goes up, and your free haircut arrives by itself. Here are the six concrete benefits for you, the client.",
  tocTitle: "In this article",
  summaryTitle: "In short",
  summary: [
    "Your card is a QR code on your phone: you can't leave it at home.",
    "4 paid cuts, the 5th free (or the threshold your salon chose), with a notification.",
    "Less waiting: online booking and “On my way” when your salon offers them.",
    "You pick your barber thanks to ratings and the salon map.",
    "The app is free, needs no download, and sign-up takes 30 seconds.",
    "Your data stays private: email and first name, nothing else.",
  ],
  benefitsTitle: "The 6 benefits of a barber loyalty card on your phone",
  benefits: [
    {
      title: "A card you can't lose",
      text: "Your Trimya QR code is on your phone, which you almost always have with you. It doesn't get wet, bent or left in a drawer. It is personal and only valid for 60 seconds, so a screenshot sent to a friend is useless.",
    },
    {
      title: "A free haircut that unlocks by itself",
      text: "At every paid cut, the salon scans your QR code and your counter goes up. By default, 4 cuts are paid and the 5th is free: each salon can set its own threshold, from 1 to 20 cuts. As soon as your free cut is unlocked, you get a notification. Nobody counts for you, and nobody can forget.",
    },
    {
      title: "Less waiting, fewer wasted trips",
      text: "When your salon offers online booking, you pick your slot and service in a few taps: haircut, beard, haircut with beard, colouring. With “On my way”, you tell the salon you're coming and they get your chair ready. You can also message your salon to confirm a time or warn about a delay.",
    },
    {
      title: "A barber you choose with confidence",
      text: "After each haircut, you can give 1 to 5 stars and leave a comment. These ratings help other clients choose. To find a salon near you, there is also the Trimya salon map.",
    },
    {
      title: "Free, no download, 30 seconds",
      text: "The app is free, with no subscription or in-app purchase. It opens in your phone's browser and can be added to your home screen like an app. To sign up, you give your email, enter the 6-digit code you receive in your inbox, then your first name: there is no password to remember.",
    },
    {
      title: "Data that stays private",
      text: "Trimya only collects your email address and first name, which is what it takes to identify you at the salon. There are no ads, no data reselling and no tracking. Your exchanges are encrypted and your data is hosted in Europe.",
    },
  ],
  extraTitle: "And at home? The at-home haircut",
  extra:
    "Some salons also offer at-home haircuts: you ask your favourite barber to come to your place, which is handy on busy days. Like online booking, it is a feature the salon turns on from its side: ask whether they offer it.",
  howTitle: "How to get started, in three steps",
  how: [
    "Open app.trimya.app on your phone.",
    "Sign in with your email, the 6-digit code and your first name.",
    "Show your QR code at the salon at every cut: the counter goes up by itself.",
  ],
  howNames: ["Open Trimya", "Sign in", "Show your QR code"],
  askTitle: "My barber doesn't use Trimya, what can I do?",
  ask: "Tell your barber about it. A salon can start for free with the Discovery plan, and activating Trimya Pro takes less than 24 hours. A 14-day Pro trial is included at activation.",
  faqTitle: "Frequently asked questions from clients",
  faq: [
    { question: "Is the Trimya app free for clients?", answer: "Yes. Trimya is free for clients, with no subscription or in-app purchase. Trimya never bills the client directly." },
    { question: "Do I need to download an app to get my loyalty card?", answer: "No. Trimya works directly in your phone's browser and can be installed on your home screen. App Store and Google Play versions are planned but not available yet." },
    { question: "How does the free haircut work?", answer: "The salon scans your QR code at every paid cut. By default, the 5th cut is free after 4 paid cuts, and you get a notification when it unlocks. Each salon can set its own threshold, from 1 to 20 cuts." },
    { question: "What data does Trimya collect about me?", answer: "Your email address and first name, nothing more. There are no ads, no data reselling and no tracking, and data is hosted in Europe." },
    { question: "Can I book a haircut with Trimya?", answer: "Yes, if your salon offers online booking: you pick your slot and service (haircut, beard, colouring). The salon turns this feature on." },
  ],
  keywords: ["barber loyalty card", "digital loyalty card", "loyalty card on phone", "free haircut", "QR code loyalty", "barber app for clients", "Trimya"],
  cta: {
    title: "Your loyalty card, without the paper.",
    text: "Open Trimya and show your QR code at your next visit to the salon.",
    demo: "Open Trimya",
    pricing: "See the features",
  },
};

const H2 = "font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl";

export function ClientBenefitsArticleView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const c = POST.copy[locale];
  const url = path("blogClientBenefits", locale);
  const words = [
    t.intro,
    ...t.benefits.map((b) => b.text),
    t.extra,
    ...t.how,
    t.ask,
    ...t.faq.map((f) => f.answer),
  ]
    .join(" ")
    .split(/\s+/).length;

  return (
    <>
      <JsonLd
        data={blogPostGraph({
          locale,
          url,
          title: c.title,
          description: c.excerpt,
          published: POST.published,
          image: POST.cover,
          keywords: t.keywords,
          wordCount: words,
          about: "client",
          howTo: {
            name: locale === "en" ? "How to get started with Trimya as a client" : "Comment commencer avec Trimya en tant que client",
            totalTime: "PT1M",
            steps: t.how.map((text, i) => ({ name: t.howNames[i], text })),
          },
        })}
      />
      <JsonLd data={faqPage(t.faq)} />
      <JsonLd
        data={breadcrumbList(
          [
            { name: t.crumbBlog, path: path("blog", locale) },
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
            {t.back}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary-ink">{c.tag}</p>
          <h1 className="mt-3 text-[2.2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-dim">
            <time dateTime={POST.published.slice(0, 10)}>{formatDate(POST.published, locale)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden className="h-4 w-4" />
              {c.readingMinutes} {t.minutes}
            </span>
          </p>
        </header>

        <ArticleCover post={POST} title={c.title} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,42rem)_20rem] lg:justify-between lg:gap-16">
          <div>
            <p className="text-lg leading-relaxed sm:text-xl">{t.intro}</p>

            <aside className="mt-8 rounded-[1.5rem] border border-border bg-sun-wash p-6">
              <h2 className="font-display text-lg font-bold">{t.summaryTitle}</h2>
              <ul className="mt-3 space-y-2">
                {t.summary.map((s) => (
                  <li key={s} className="flex gap-2.5 text-sm leading-relaxed sm:text-base">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary-ink" strokeWidth={3} />
                    {s}
                  </li>
                ))}
              </ul>
            </aside>

            <section className="mt-12 scroll-mt-28" id="avantages">
              <h2 className={H2}>{t.benefitsTitle}</h2>
              <ol className="mt-6 space-y-9">
                {t.benefits.map((b, i) => (
                  <li key={b.title} className="flex gap-4">
                    <span
                      aria-hidden
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface font-display text-lg font-bold shadow-soft"
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold tracking-tight">{b.title}</h3>
                      <p className="mt-2 leading-relaxed text-text-muted">{b.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-12 scroll-mt-28" id="domicile">
              <h2 className={H2}>{t.extraTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">{t.extra}</p>
            </section>

            <section className="mt-12 scroll-mt-28" id="commencer">
              <h2 className={H2}>{t.howTitle}</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-relaxed text-text-muted sm:text-lg">
                {t.how.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
            </section>

            <section className="mt-12 scroll-mt-28" id="salon-sans-trimya">
              <h2 className={H2}>{t.askTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">{t.ask}</p>
              <p className="mt-3 text-sm">
                <Link href={path("salons", locale)} className="font-semibold underline underline-offset-4">
                  {locale === "en" ? "Trimya for salons" : "Trimya pour les salons"}
                </Link>
              </p>
            </section>

            <section className="mt-12 scroll-mt-28" id="faq">
              <h2 className={cn(H2, "mb-6")}>{t.faqTitle}</h2>
              <FaqList items={t.faq} headingLevel="h3" />
            </section>
          </div>

          <ArticleAside
            tocTitle={t.tocTitle}
            items={[
              { id: "avantages", label: t.benefitsTitle },
              { id: "domicile", label: t.extraTitle },
              { id: "commencer", label: t.howTitle },
              { id: "salon-sans-trimya", label: t.askTitle },
              { id: "faq", label: t.faqTitle },
            ]}
            cta={{ title: t.cta.title, text: t.cta.text, label: t.cta.demo, href: "https://app.trimya.app" }}
          />
        </div>
      </article>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: "https://app.trimya.app" }}
        secondaryCta={{ label: t.cta.pricing, href: path("clients", locale) }}
      />
    </>
  );
}
