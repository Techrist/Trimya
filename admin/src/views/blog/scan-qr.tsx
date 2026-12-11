import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Clock } from "lucide-react";
import { CONTAINER, CTABand, FaqList } from "@/components/public/primitives";
import { SeekableVideo } from "@/components/public/SeekableVideo";
import { TikTokIcon } from "@/components/public/social";
import { path, type Locale } from "@/i18n/routes";
import { BLOG_POSTS, formatDate } from "@/lib/blog";
import { JsonLd, blogPostGraph, breadcrumbList, faqPage } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

/**
 * Article « Scanner le QR code d'un client après sa coupe ». Le texte visible,
 * les étapes et la FAQ alimentent aussi les données structurées (BlogPosting,
 * VideoObject, HowTo, FAQPage) : un seul contenu, pas de divergence.
 */

const POST = BLOG_POSTS.find((p) => p.key === "blogScanQr")!;
const VIDEO = POST.video!;

interface Step {
  title: string;
  text: string;
  image?: { src: string; alt: string };
}

const FR = {
  crumbBlog: "Blog",
  back: "Tous les articles",
  minutes: "min de lecture",
  intro:
    "Avec Trimya, la carte de fidélité du salon tient dans le téléphone du client. Après la coupe, le coiffeur scanne son QR code avec l'app Trimya Pro, indique qui a fait la coupe et à quel prix, puis valide. À la 4ᵉ coupe payée, la 5ᵉ est offerte automatiquement. Voici le geste complet, en vidéo puis pas à pas.",
  tiktok: "Voir sur TikTok",
  videoCaption: "Vidéo de 25 secondes, avec les vraies captures de l'app. Sous-titres disponibles.",
  summaryTitle: "En bref",
  summary: [
    "Le client ouvre son QR code dans l'app Trimya (app.trimya.app).",
    "Le coiffeur le scanne depuis l'onglet « Scanner » de Trimya Pro (pro.trimya.app).",
    "Il choisit le coiffeur, saisit le prix en FCFA et touche « Ajouter la coupe ».",
    "4 coupes payées = la 5ᵉ offerte, débloquée et notifiée au client automatiquement.",
  ],
  whyTitle: "Pourquoi abandonner la carte de fidélité papier ?",
  why: [
    "La carte papier se perd, se mouille, s'oublie à la maison. Et un tampon se recopie facilement : le salon ne sait jamais vraiment combien de coupes un client a faites.",
    "Avec le QR code Trimya, chaque coupe est enregistrée au moment où elle est payée, au nom du client et du coiffeur qui l'a faite. Le client voit sa progression sur son téléphone, le salon voit son activité réelle.",
  ],
  stepsTitle: "Les 4 étapes du scan, pas à pas",
  steps: [
    {
      title: "Le client ouvre son QR code",
      text: "Sur son téléphone, le client ouvre l'app Trimya et affiche « Mon QR code ». Le code est personnel et ne reste valable que 60 secondes : une capture d'écran envoyée à un ami ne fonctionne pas.",
    },
    {
      title: "Le coiffeur scanne le QR code",
      text: "Dans Trimya Pro, le coiffeur ouvre l'onglet « Scanner » et pointe la caméra vers l'écran du client. En une seconde, la fiche s'affiche : nom du client, téléphone et progression de sa carte (par exemple 3/4).",
      image: { src: "/blog/etapes/client-identifie.webp", alt: "Écran Trimya Pro « Client identifié » : Junior, progression 3 sur 4" },
    },
    {
      title: "Il choisit le coiffeur et le prix",
      text: "Le choix du coiffeur est obligatoire : chaque coupe est attribuée à la personne qui l'a faite, ce qui permet ensuite de suivre l'activité de chaque membre de l'équipe. Le prix de la coupe se saisit en FCFA et reprend par défaut le dernier montant utilisé.",
      image: { src: "/blog/etapes/coiffeur-et-prix.webp", alt: "Écran Trimya Pro : coiffeur Éric sélectionné, prix 2 000 FCFA, bouton Ajouter la coupe" },
    },
    {
      title: "Il valide la coupe",
      text: "Un appui sur « Ajouter la coupe » enregistre la visite. La carte du client avance d'une case, dans l'app du salon comme sur le téléphone du client. Le bouton « Scanner un autre client » relance directement la caméra.",
      image: { src: "/blog/etapes/recompense-debloquee.webp", alt: "Écran Trimya Pro « Coupe ajoutée », 4 sur 4, Récompense débloquée" },
    },
  ] as Step[],
  rewardTitle: "Et à la 4ᵉ coupe ?",
  reward:
    "Quand le client atteint 4 coupes payées, Trimya affiche « Récompense débloquée » : sa prochaine coupe est offerte, et le client reçoit une notification. Personne n'a besoin de compter ni de vérifier un carnet : la règle s'applique toute seule, de la même façon pour tous les clients.",
  gainsTitle: "Ce que le salon y gagne",
  gains: [
    "Des clients qui reviennent : la coupe offerte est visible et proche, sur leur téléphone.",
    "Zéro triche : un QR code qui expire en 60 secondes ne se recopie pas.",
    "Le suivi de l'équipe : coupes et chiffre d'affaires par coiffeur.",
    "Un fichier clients à jour, construit automatiquement à chaque passage.",
  ],
  faqTitle: "Questions fréquentes sur le scan",
  faq: [
    { question: "Le client doit-il installer une application ?", answer: "Non. Il ouvre app.trimya.app dans le navigateur de son téléphone et crée son compte. Il peut ensuite ajouter Trimya à son écran d'accueil comme une application." },
    { question: "Le QR code peut-il être copié ou partagé ?", answer: "Non. Le QR code est lié au compte du client et expire au bout de 60 secondes. Une capture d'écran envoyée à quelqu'un d'autre devient inutilisable." },
    { question: "Combien de temps prend le scan ?", answer: "Quelques secondes : le client est reconnu dès que le QR code est dans le cadre, puis il reste à choisir le coiffeur, vérifier le prix et valider." },
    { question: "Pourquoi faut-il choisir le coiffeur ?", answer: "Chaque coupe est attribuée à un coiffeur. Le gérant voit ainsi combien de coupes et quel chiffre d'affaires chaque membre de l'équipe a réalisés." },
    { question: "Combien coûte Trimya pour un salon ?", answer: "Les tarifs sont détaillés sur la page Tarifs. Un essai Pro gratuit de 14 jours permet de tester le scan sans engagement." },
  ],
  keywords: ["scanner QR code client", "carte de fidélité coiffeur", "QR code fidélité", "Trimya Pro", "salon de coiffure", "barbier", "coupe offerte"],
  cta: {
    title: "Prêt à scanner ton premier client ?",
    text: "Essai Pro gratuit de 14 jours, activation sous 24h, sans engagement.",
    demo: "Démarrer la démo",
    pricing: "Voir les tarifs",
  },
};

const EN: typeof FR = {
  crumbBlog: "Blog",
  back: "All articles",
  minutes: "min read",
  intro:
    "With Trimya, the salon's loyalty card lives on the client's phone. After the haircut, the barber scans their QR code with the Trimya Pro app, picks who did the cut and at what price, then confirms. After 4 paid cuts, the 5th is free, automatically. Here is the whole flow, on video and then step by step.",
  tiktok: "Watch on TikTok",
  videoCaption: "25-second video with real app screens. Voice-over in French, English subtitles available.",
  summaryTitle: "In short",
  summary: [
    "The client opens their QR code in the Trimya app (app.trimya.app).",
    "The barber scans it from the “Scanner” tab of Trimya Pro (pro.trimya.app).",
    "They pick the barber, enter the price in FCFA and tap “Add the cut”.",
    "4 paid cuts = the 5th is free, unlocked and notified to the client automatically.",
  ],
  whyTitle: "Why drop the paper loyalty card?",
  why: [
    "Paper cards get lost, wet or left at home. And a stamp is easy to copy: the salon never really knows how many cuts a client has had.",
    "With the Trimya QR code, every cut is recorded when it is paid, under the client's name and the barber who did it. The client sees their progress on their phone; the salon sees its real activity.",
  ],
  stepsTitle: "The 4 steps of the scan",
  steps: [
    {
      title: "The client opens their QR code",
      text: "On their phone, the client opens the Trimya app and shows “My QR code”. The code is personal and only valid for 60 seconds: a screenshot sent to a friend won't work.",
    },
    {
      title: "The barber scans the QR code",
      text: "In Trimya Pro, the barber opens the “Scanner” tab and points the camera at the client's screen. Within a second the profile appears: client name, phone number and loyalty progress (for example 3/4).",
      image: { src: "/blog/etapes/client-identifie.webp", alt: "Trimya Pro “Client identified” screen: Junior, progress 3 of 4" },
    },
    {
      title: "They pick the barber and the price",
      text: "Choosing the barber is required: every cut is credited to the person who did it, so you can follow each team member's activity. The price is entered in FCFA and defaults to the last amount used.",
      image: { src: "/blog/etapes/coiffeur-et-prix.webp", alt: "Trimya Pro screen: barber Éric selected, price 2,000 FCFA, Add the cut button" },
    },
    {
      title: "They record the cut",
      text: "Tapping “Add the cut” records the visit. The client's card moves forward one slot, in the salon app and on the client's phone. The “Scan another customer” button reopens the camera straight away.",
      image: { src: "/blog/etapes/recompense-debloquee.webp", alt: "Trimya Pro “Haircut added” screen, 4 of 4, Reward unlocked" },
    },
  ],
  rewardTitle: "And on the 4th cut?",
  reward:
    "When the client reaches 4 paid cuts, Trimya shows “Reward unlocked”: their next cut is free, and the client gets a notification. Nobody has to count or check a notebook: the rule applies by itself, the same way for every client.",
  gainsTitle: "What the salon gets out of it",
  gains: [
    "Clients who come back: the free cut is visible and close, right on their phone.",
    "No cheating: a QR code that expires in 60 seconds can't be copied.",
    "Team tracking: cuts and revenue per barber.",
    "An up-to-date client list, built automatically at every visit.",
  ],
  faqTitle: "Frequently asked questions about the scan",
  faq: [
    { question: "Does the client need to install an app?", answer: "No. They open app.trimya.app in their phone's browser and create an account. They can then add Trimya to their home screen like an app." },
    { question: "Can the QR code be copied or shared?", answer: "No. The QR code is tied to the client's account and expires after 60 seconds. A screenshot sent to someone else becomes useless." },
    { question: "How long does the scan take?", answer: "A few seconds: the client is recognised as soon as the QR code is in the frame, then you pick the barber, check the price and confirm." },
    { question: "Why do you have to pick the barber?", answer: "Every cut is credited to a barber. The manager can then see how many cuts and how much revenue each team member brought in." },
    { question: "How much does Trimya cost for a salon?", answer: "Prices are detailed on the Pricing page. A 14-day free Pro trial lets you try the scan with no commitment." },
  ],
  keywords: ["scan client QR code", "barber loyalty card", "QR code loyalty", "Trimya Pro", "hair salon", "barbershop", "free haircut"],
  cta: {
    title: "Ready to scan your first client?",
    text: "14-day free Pro trial, activation within 24h, no commitment.",
    demo: "Start the demo",
    pricing: "See pricing",
  },
};

const H2 = "font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl";
const P = "mt-4 text-base leading-relaxed text-text-muted sm:text-lg";

export function ScanQrArticleView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const c = POST.copy[locale];
  const url = path("blogScanQr", locale);
  const words = [t.intro, ...t.why, ...t.steps.map((s) => s.text), t.reward, ...t.gains, ...t.faq.map((f) => f.answer)]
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
          video: VIDEO,
          howTo: {
            name: c.title,
            totalTime: "PT1M",
            steps: t.steps.map((s) => ({ name: s.title, text: s.text, image: s.image?.src })),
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
        <header className="max-w-3xl">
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

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="max-w-2xl">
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

            <section className="mt-12">
              <h2 className={H2}>{t.whyTitle}</h2>
              {t.why.map((p) => (
                <p key={p} className={P}>
                  {p}
                </p>
              ))}
            </section>

            <section className="mt-12">
              <h2 className={H2}>{t.stepsTitle}</h2>
              <ol className="mt-6 space-y-10">
                {t.steps.map((s, i) => (
                  <li key={s.title} id={`etape-${i + 1}`} className="scroll-mt-28">
                    <div className="flex gap-4">
                      <span
                        aria-hidden
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold",
                          i === t.steps.length - 1 ? "bg-primary text-ink" : "border border-border bg-surface shadow-soft",
                        )}
                      >
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
                        <p className="mt-2 leading-relaxed text-text-muted">{s.text}</p>
                        {s.image ? (
                          <figure className="mt-5 w-56 overflow-hidden rounded-[1.6rem] border-[6px] border-ink bg-ink shadow-soft sm:w-64">
                            <Image src={s.image.src} alt={s.image.alt} width={390} height={844} sizes="16rem" />
                          </figure>
                        ) : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-12">
              <h2 className={H2}>{t.rewardTitle}</h2>
              <p className={P}>{t.reward}</p>
            </section>

            <section className="mt-12">
              <h2 className={H2}>{t.gainsTitle}</h2>
              <ul className="mt-5 space-y-3">
                {t.gains.map((g) => (
                  <li key={g} className="flex gap-3 text-base leading-relaxed sm:text-lg">
                    <Check aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-success" strokeWidth={3} />
                    {g}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className={cn(H2, "mb-6")}>{t.faqTitle}</h2>
              <FaqList items={t.faq} headingLevel="h3" />
              <p className="mt-4 text-sm text-text-muted">
                <Link href={path("pricing", locale)} className="underline underline-offset-4">
                  {locale === "en" ? "See Trimya pricing" : "Voir les tarifs de Trimya"}
                </Link>
              </p>
            </section>
          </div>

          <aside className="order-first lg:order-none">
            <figure className="lg:sticky lg:top-28">
              <SeekableVideo
                className="mx-auto aspect-[9/16] w-full max-w-[22rem] rounded-[2rem] bg-ink shadow-soft"
                controls
                playsInline
                preload="metadata"
                poster={POST.cover}
                aria-label={VIDEO.title[locale]}
              >
                <source src={VIDEO.src} type="video/mp4" />
                <track
                  kind="subtitles"
                  src="/blog/scanner-qr-code-fidelite.fr.vtt"
                  srcLang="fr"
                  label="Français"
                  default={locale === "fr"}
                />
                <track
                  kind="subtitles"
                  src="/blog/scanner-qr-code-fidelite.en.vtt"
                  srcLang="en"
                  label="English"
                  default={locale === "en"}
                />
              </SeekableVideo>
              <figcaption className="mx-auto mt-3 max-w-[22rem] text-center text-xs text-text-dim">
                {t.videoCaption}
              </figcaption>
              {VIDEO.tiktokUrl ? (
                <p className="mt-4 text-center">
                  <a
                    href={VIDEO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
                  >
                    <TikTokIcon className="h-4 w-4" />
                    {t.tiktok}
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                </p>
              ) : null}
            </figure>
          </aside>
        </div>
      </article>

      <CTABand
        title={t.cta.title}
        description={t.cta.text}
        primaryCta={{ label: t.cta.demo, href: path("contact", locale) }}
        secondaryCta={{ label: t.cta.pricing, href: path("pricing", locale) }}
      />
    </>
  );
}
