import Link from "next/link";
import {
  CONTAINER,
  CTABand,
  FeatureGroups,
  PageHero,
  SectionHeading,
  Steps,
} from "@/components/public/primitives";
import { ClientScreen, Phone, PhoneStage, Toast } from "@/components/public/visuals";
import { path, type Locale } from "@/i18n/routes";
import { JsonLd, breadcrumbList } from "@/lib/jsonld";
import { cn } from "@/lib/cn";

const FR = {
  crumb: "Pour les clients",
  title: { before: "Ta carte fidélité ", marked: "dans ton téléphone" },
  intro: "Plus de carte de fidélité papier qui se perd. Ton coiffeur ou ton barbier scanne ton QR code, le compteur monte, et au bout de quelques coupes, la suivante est offerte. Réserve ton créneau en ligne, rejoins la file d'attente ou commande une coupe à domicile. Pour une coiffure homme, femme ou enfant. Gratuit pour toujours.",
  openApp: "Ouvrir Trimya",
  discover: "Découvrir les fonctionnalités",
  toast: { title: "Ta coupe est offerte", text: "Montre ton QR au salon" },
  featuresTitle: "Tout dans une seule app",
  groups: [
    {
      title: "Au salon",
      intro: "Ta fidélité compte à chaque passage.",
      items: [
        { title: "QR code personnel", description: "Affiche ton QR en 1 tap. Ton coiffeur le scanne, ton compteur monte automatiquement. Aucune saisie, aucune triche possible." },
        { title: "Notifications de récompense", description: "Dès que ta coupe gratuite est débloquée, tu reçois une notif. Plus jamais d'oubli." },
        { title: "Note tes coiffeurs", description: "Après chaque coupe, donne 1 à 5 étoiles et un commentaire. Aide la communauté à choisir les meilleurs." },
        { title: "Abonnement illimité", description: "Quand ton salon le propose, paie une fois par mois pour des coupes illimitées." },
      ],
    },
    {
      title: "Avant de venir",
      intro: "Moins d'attente, moins d'allers-retours.",
      items: [
        { title: "Réservations en ligne", description: "Réserve ton créneau quand ton salon le propose. Coupe, barbe, coloration — choisis ton service en 3 taps." },
        { title: "« Je suis en route »", description: "Signale ton arrivée prochaine, ton salon prépare ton poste. Plus de file d'attente." },
        { title: "Messagerie directe", description: "Discute avec ton salon : confirme un horaire, signale un retard, demande un produit." },
      ],
    },
    {
      title: "Chez toi",
      intro: "Le salon se déplace.",
      items: [
        { title: "Coupe à domicile", description: "Commande ton coiffeur préféré pour qu'il vienne chez toi. Idéal pour les jours chargés." },
      ],
    },
  ],
  stepsTitle: "Trois étapes, une seule fois",
  stepsIntro: "L'inscription est instantanée, l'usage est immédiat.",
  steps: [
    { title: "Ouvre Trimya sur ton téléphone", description: "App gratuite, utilisable depuis ton navigateur et installable sur ton écran d'accueil. Bientôt sur App Store et Google Play. Pas d'abonnement, pas d'achat in-app." },
    { title: "Connecte-toi avec ton email", description: "Ton adresse email, un code à 6 chiffres reçu dans ta boîte, ton prénom. 30 secondes." },
    { title: "Présente ton QR au salon", description: "À chaque coupe. Le compteur monte tout seul. À la récompense, ta coupe est offerte." },
  ],
  privacyTitle: "Tes données restent privées",
  privacyText: "On collecte ton adresse email et ton prénom : c'est tout ce qu'il nous faut pour t'identifier auprès du salon. Aucune publicité, aucune revente, aucun tracking. Tes échanges sont chiffrés et tes données hébergées en Europe.",
  privacyLink: "Lire notre politique de confidentialité",
  cta: { title: "Demande à ton coiffeur si Trimya est là.", text: "Sinon, parle-lui-en — il pourra activer son salon en 24h." },
};

const EN: typeof FR = {
  crumb: "For clients",
  title: { before: "Your loyalty card ", marked: "on your phone" },
  intro: "No more paper loyalty cards getting lost. Your barber scans your QR code, the counter goes up, and after a few haircuts the next one is free. Book your slot online, join the queue or order a haircut at home. For men's, women's or kids' hairstyles. Free forever.",
  openApp: "Open Trimya",
  discover: "Explore the features",
  toast: { title: "Your haircut is free", text: "Show your QR at the salon" },
  featuresTitle: "Everything in a single app",
  groups: [
    {
      title: "At the salon",
      intro: "Every visit counts towards your reward.",
      items: [
        { title: "Personal QR code", description: "Show your QR in one tap. Your barber scans it and your counter goes up automatically. Nothing to type, no way to cheat." },
        { title: "Reward notifications", description: "As soon as your free haircut is unlocked, you get a notification. Never forget it again." },
        { title: "Rate your barbers", description: "After each haircut, give 1 to 5 stars and a comment. Help the community pick the best." },
        { title: "Unlimited subscription", description: "When your salon offers it, pay once a month for unlimited haircuts." },
      ],
    },
    {
      title: "Before you come",
      intro: "Less waiting, fewer wasted trips.",
      items: [
        { title: "Online booking", description: "Book your slot when your salon offers it. Haircut, beard, colouring — pick your service in 3 taps." },
        { title: "“On my way”", description: "Tell the salon you are coming and they get your chair ready. No more queuing." },
        { title: "Direct messaging", description: "Chat with your salon: confirm a time, say you are running late, ask for a product." },
      ],
    },
    {
      title: "At home",
      intro: "The salon comes to you.",
      items: [
        { title: "At-home haircut", description: "Ask your favourite barber to come to your place. Ideal on busy days." },
      ],
    },
  ],
  stepsTitle: "Three steps, once and for all",
  stepsIntro: "Sign-up is instant and you can use it right away.",
  steps: [
    { title: "Open Trimya on your phone", description: "A free app you use in your browser and can install on your home screen. Coming soon to the App Store and Google Play. No subscription, no in-app purchase." },
    { title: "Sign in with your email", description: "Your email address, a 6-digit code in your inbox, your first name. 30 seconds." },
    { title: "Show your QR at the salon", description: "At every haircut. The counter goes up by itself. When the reward comes, your haircut is free." },
  ],
  privacyTitle: "Your data stays private",
  privacyText: "We collect your email address and first name: that is all we need to identify you at the salon. No ads, no reselling, no tracking. Your exchanges are encrypted and your data is hosted in Europe.",
  privacyLink: "Read our privacy policy",
  cta: { title: "Ask your barber whether Trimya is there.", text: "If not, tell them about it — they can activate their salon within 24h." },
};

export function ClientsView({ locale }: { locale: Locale }) {
  const t = locale === "en" ? EN : FR;
  const openApp = { label: t.openApp, href: "https://app.trimya.app" };
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: t.crumb, path: path("clients", locale) }], locale)} />

      <PageHero
        title={
          <>
            {t.title.before}
            <span className="marker">{t.title.marked}</span>
          </>
        }
        description={t.intro}
        primaryCta={openApp}
        secondaryCta={{ label: t.discover, href: "#features" }}
        visual={
          <PhoneStage>
            <Phone className="rotate-3">
              <ClientScreen locale={locale} />
            </Phone>
            <Toast {...t.toast} className="absolute bottom-20 left-1/2 w-max -translate-x-[85%] -rotate-3" />
          </PhoneStage>
        }
      />

      <section id="features" className={cn(CONTAINER, "scroll-mt-24 py-20 sm:py-28")}>
        <SectionHeading title={t.featuresTitle} className="mb-12" />
        <FeatureGroups groups={t.groups} />
      </section>

      <section className="border-y border-border bg-surface py-20 sm:py-28">
        <div className={CONTAINER}>
          <SectionHeading title={t.stepsTitle} description={t.stepsIntro} className="mb-16" />
          <Steps steps={t.steps} />
        </div>
      </section>

      <section className={cn(CONTAINER, "pt-20 sm:pt-28")}>
        <div className="reveal grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading title={t.privacyTitle} />
          <div className="border-l-4 border-sun pl-6">
            <p className="text-lg leading-relaxed">{t.privacyText}</p>
            <Link href={path("privacy", locale)} className="mt-4 inline-block text-sm font-semibold text-primary-ink underline underline-offset-4">
              {t.privacyLink}
            </Link>
          </div>
        </div>
      </section>

      <CTABand title={t.cta.title} description={t.cta.text} primaryCta={openApp} />
    </>
  );
}
