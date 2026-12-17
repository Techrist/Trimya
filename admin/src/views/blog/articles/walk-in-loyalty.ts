import type { Locale } from "@/i18n/routes";
import type { ArticleContent } from "../article-kit";

/**
 * Article « Programme de fidélité pour salon sans rendez-vous ». Seules des
 * fonctions qui existent dans Trimya sont décrites (QR valable 60 s, seuil de
 * 1 à 20 coupes, plan Découverte gratuit, app client sans téléchargement).
 */

const FR: ArticleContent = {
  intro:
    "Dans un salon où les clients entrent sans rendez-vous, il n'y a ni agenda, ni fiche client, ni e-mail : la plupart des programmes de fidélité en ligne supposent justement une réservation. Résultat, la fidélité repose sur une carte en carton et sur la mémoire du coiffeur. Voici comment mettre en place un programme de fidélité qui marche vraiment quand les clients passent sans prévenir.",
  summary: [
    "Un salon sans rendez-vous n'a pas besoin d'agenda : il lui faut une identification en quelques secondes au comptoir.",
    "Le bon programme se règle sur la fréquence de visite de tes clients : un seuil court (par exemple 4 coupes payées, la 5ᵉ offerte) se comprend tout de suite.",
    "Une carte sur le téléphone ne se perd pas et ne se falsifie pas, ce que le carton ne garantit pas.",
    "Avec Trimya, le client présente un QR code et le salon scanne : pas de réservation, pas de saisie, pas de caisse connectée.",
  ],
  sections: [
    {
      id: "probleme",
      title: "Pourquoi les salons sans rendez-vous sont mal servis",
      blocks: [
        { k: "p", t: "La plupart des outils de fidélité pour coiffeurs sont des modules d'un logiciel de réservation : le client est connu parce qu'il a pris rendez-vous en ligne. Dans un salon en accès libre, personne ne s'inscrit avant de venir. Le coiffeur ne sait pas à l'avance qui va entrer, ni à quelle fréquence il revient." },
        { k: "p", t: "On se rabat alors sur la carte en carton tamponnée à la main. Elle a trois défauts bien connus : on l'oublie ou on la perd, elle se falsifie facilement (un tampon, un stylo) et elle ne laisse aucune trace chiffrée pour le salon." },
      ],
    },
    {
      id: "criteres",
      title: "Les 5 critères d'un programme adapté au passage libre",
      blocks: [
        { k: "ol", items: [
          "Aucune réservation requise : le client entre, se fait couper les cheveux, et la coupe est comptée.",
          "Moins de cinq secondes au comptoir : si l'enregistrement ralentit la file, le coiffeur arrêtera de le faire.",
          "Aucune saisie à la main du téléphone ou du prénom à chaque visite.",
          "Impossible à tricher : une carte que l'on ne peut pas tamponner soi-même ni copier.",
          "Compatible avec l'argent liquide et le paiement mobile : le programme ne doit dépendre d'aucun paiement par carte bancaire.",
        ] },
        { k: "p", t: "Un programme qui coche ces cinq cases a bien plus de chances de rester utilisé dans la durée que n'importe quelle option avancée." },
      ],
    },
    {
      id: "recompenses",
      title: "Quelle récompense choisir ?",
      blocks: [
        { k: "p", t: "La structure la plus simple reste la meilleure pour un salon en passage libre : « N coupes payées, la suivante offerte ». Le client comprend la règle sans explication et voit sa progression." },
        { k: "h3", t: "Règle le seuil sur le rythme de tes clients" },
        { k: "p", t: "Un client qui revient toutes les deux à quatre semaines atteint une récompense à 4 coupes en deux à quatre mois. Si tes clients passent plus rarement, un seuil plus court est plus motivant ; s'ils passent chaque semaine, tu peux l'allonger. Avec Trimya, chaque salon choisit son seuil entre 1 et 20 coupes, et le réglage par défaut est de 4 coupes payées pour une 5ᵉ offerte." },
        { k: "h3", t: "Ajoute un statut pour tes meilleurs clients" },
        { k: "p", t: "Marquer un client comme VIP, ou lui proposer un abonnement coupes illimitées pour 30 jours, récompense les habitués sans compliquer la carte des autres." },
      ],
    },
    {
      id: "mise-en-place",
      title: "Mettre en place le programme en 4 étapes avec Trimya",
      blocks: [
        { k: "ol", items: [
          "Active ton salon sur pro.trimya.app. Le plan Découverte est gratuit, sans limite de durée, avec jusqu'à 50 clients et 1 coiffeur ; un essai Pro de 14 jours est offert à l'activation.",
          "Ajoute tes coiffeurs et règle ton seuil de récompense dans Profil.",
          "Explique la règle à tes clients : ils ouvrent app.trimya.app sur leur téléphone, s'inscrivent avec un e-mail, un code à 6 chiffres et leur prénom, puis affichent leur QR code.",
          "À chaque coupe payée, scanne le QR code, choisis le coiffeur et saisis le prix. Le compteur du client monte et il reçoit une notification quand sa coupe offerte est débloquée.",
        ] },
        { k: "p", t: "Le QR code du client n'est valable que 60 secondes : une capture d'écran envoyée à un ami ne sert à rien. L'application s'ouvre dans le navigateur, sans téléchargement." },
      ],
    },
    {
      id: "erreurs",
      title: "Les erreurs à éviter",
      blocks: [
        { k: "ul", items: [
          "Un seuil trop élevé : plus la première récompense est lointaine, moins elle motive.",
          "Une règle qu'il faut expliquer pendant deux minutes : si le client ne la comprend pas en dix secondes, simplifie-la.",
          "Ne pas afficher le programme : une affiche près du miroir qui explique la règle est le moyen le plus simple de faire adopter le programme.",
          "Enregistrer les coupes après coup : scanne au moment du paiement, sinon des visites seront oubliées.",
        ] },
      ],
    },
  ],
  howTo: {
    name: "Mettre en place un programme de fidélité dans un salon sans rendez-vous",
    totalTime: "PT15M",
    steps: [
      { name: "Activer le salon", text: "Active ton salon sur pro.trimya.app avec le plan Découverte gratuit ou l'essai Pro de 14 jours." },
      { name: "Régler la récompense", text: "Ajoute tes coiffeurs et choisis ton seuil de récompense, de 1 à 20 coupes." },
      { name: "Expliquer la règle aux clients", text: "Les clients ouvrent app.trimya.app, s'inscrivent avec leur e-mail et affichent leur QR code." },
      { name: "Scanner à chaque coupe", text: "Scanne le QR code, choisis le coiffeur et saisis le prix ; le compteur monte automatiquement." },
    ],
  },
  faq: [
    { question: "Faut-il que mes clients prennent rendez-vous pour utiliser Trimya ?", answer: "Non. La fidélité fonctionne sans aucune réservation : le client présente son QR code après la coupe et le salon le scanne. La réservation en ligne est une fonction distincte, incluse dans le plan Pro." },
    { question: "Mes clients doivent-ils télécharger une application ?", answer: "Non. L'application client s'ouvre directement dans le navigateur du téléphone et peut s'ajouter à l'écran d'accueil. Des versions App Store et Google Play sont prévues mais pas encore disponibles." },
    { question: "Et si un client n'a plus de batterie ou a oublié son téléphone ?", answer: "Le salon peut retrouver le client dans la liste de ses clients et ajouter la coupe manuellement depuis sa fiche." },
    { question: "Un client peut-il tricher en réutilisant son QR code ?", answer: "Le QR code n'est valable que 60 secondes et c'est le salon qui scanne et enregistre la coupe, avec le coiffeur et le prix. Le client ne peut donc pas ajouter de coupes lui-même." },
    { question: "Est-ce vraiment gratuit pour le salon ?", answer: "Le plan Découverte est gratuit, sans limite de durée, pour jusqu'à 50 clients et 1 coiffeur. Le plan Standard coûte 10 000 FCFA par mois (environ 15 euros) et le plan Pro 15 000 FCFA par mois, sans engagement." },
  ],
  keywords: ["programme de fidélité salon de coiffure", "salon de coiffure sans rendez-vous", "carte de fidélité coiffeur", "fidéliser clients coiffeur", "carte de fidélité digitale", "QR code fidélité", "Trimya"],
  cta: {
    title: "Un programme de fidélité sans rendez-vous, sans papier.",
    text: "Démo gratuite de 14 jours, activation sous 24 h, aucun engagement.",
    label: "Démarrer la démo",
    href: "/contact",
    secondaryLabel: "Voir les tarifs",
    secondaryRoute: "pricing",
  },
};

const EN: ArticleContent = {
  intro:
    "In a shop where customers just walk in, there is no appointment book, no client record and no email address on file, and most online loyalty tools assume a booking. So loyalty ends up depending on a cardboard card and the barber's memory. Here is how to set up a loyalty program that really works when customers drop in without warning.",
  summary: [
    "A walk-in shop doesn't need a booking calendar: it needs to identify the customer in a few seconds at the till.",
    "Set the reward threshold around how often your customers come back: a short one (for example 4 paid cuts, the 5th free) is understood at once.",
    "A card on the phone can't be lost or forged, which cardboard can't promise.",
    "With Trimya, the customer shows a QR code and the shop scans it: no booking, no typing, no connected till.",
  ],
  sections: [
    {
      id: "problem",
      title: "Why walk-in shops are poorly served",
      blocks: [
        { k: "p", t: "Most barber loyalty tools are modules of a booking system: the customer is known because they booked online. In a walk-in shop, nobody signs up before coming. The barber doesn't know who will walk in, or how often they come back." },
        { k: "p", t: "So shops fall back on a cardboard card stamped by hand. It has three well-known flaws: it gets forgotten or lost, it is easy to fake (a stamp, a pen) and it leaves no record the shop can count." },
      ],
    },
    {
      id: "criteria",
      title: "5 criteria for a walk-in-friendly loyalty program",
      blocks: [
        { k: "ol", items: [
          "No booking required: the customer walks in, gets a haircut, and the cut is counted.",
          "Under five seconds at the till: if recording slows the queue, the barber will stop doing it.",
          "No typing a phone number or name at every visit.",
          "Impossible to cheat: a card nobody can stamp themselves or copy.",
          "Works with cash and mobile money: the program shouldn't depend on card payments.",
        ] },
        { k: "p", t: "A program that ticks these five boxes is far more likely to keep being used over time than one with any advanced feature." },
      ],
    },
    {
      id: "rewards",
      title: "Which reward should you choose?",
      blocks: [
        { k: "p", t: "The simplest structure is the best one for a walk-in shop: “N paid cuts, the next one free”. Customers understand the rule without explanation and can see their progress." },
        { k: "h3", t: "Set the threshold to your customers' rhythm" },
        { k: "p", t: "A customer who comes back every two to four weeks reaches a 4-cut reward in two to four months. If your customers come less often, a shorter threshold is more motivating; if they come every week, you can lengthen it. With Trimya, each shop picks its own threshold from 1 to 20 cuts, and the default is 4 paid cuts for a free 5th." },
        { k: "h3", t: "Add a status for your best customers" },
        { k: "p", t: "Marking a customer as VIP, or offering a 30-day unlimited haircut subscription, rewards regulars without complicating everyone else's card." },
      ],
    },
    {
      id: "setup",
      title: "Set it up in 4 steps with Trimya",
      blocks: [
        { k: "ol", items: [
          "Activate your shop at pro.trimya.app. The Discovery plan is free with no time limit, for up to 50 customers and 1 barber; a 14-day Pro trial is included at activation.",
          "Add your barbers and set your reward threshold in Profile.",
          "Explain the rule to your customers: they open app.trimya.app on their phone, sign up with an email, a 6-digit code and their first name, then show their QR code.",
          "At every paid cut, scan the QR code, pick the barber and enter the price. The customer's counter goes up and they get a notification when their free cut unlocks.",
        ] },
        { k: "p", t: "The customer's QR code is only valid for 60 seconds, so a screenshot sent to a friend is useless. The app opens in the browser with nothing to download." },
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes to avoid",
      blocks: [
        { k: "ul", items: [
          "A threshold that's too high: the further away the first reward, the less it motivates.",
          "A rule that takes two minutes to explain: if customers don't get it in ten seconds, simplify it.",
          "Not displaying the program: a poster by the mirror explaining the rule is the simplest way to get customers to adopt it.",
          "Recording cuts after the fact: scan at the moment of payment, or visits will be forgotten.",
        ] },
      ],
    },
  ],
  howTo: {
    name: "Set up a loyalty program in a walk-in barbershop",
    totalTime: "PT15M",
    steps: [
      { name: "Activate the shop", text: "Activate your shop at pro.trimya.app with the free Discovery plan or the 14-day Pro trial." },
      { name: "Set the reward", text: "Add your barbers and choose your reward threshold, from 1 to 20 cuts." },
      { name: "Explain the rule to customers", text: "Customers open app.trimya.app, sign up with their email and show their QR code." },
      { name: "Scan at every cut", text: "Scan the QR code, pick the barber and enter the price; the counter goes up automatically." },
    ],
  },
  faq: [
    { question: "Do my customers need to book an appointment to use Trimya?", answer: "No. Loyalty works with no booking at all: the customer shows their QR code after the cut and the shop scans it. Online booking is a separate feature, included in the Pro plan." },
    { question: "Do my customers have to download an app?", answer: "No. The client app opens directly in the phone's browser and can be added to the home screen. App Store and Google Play versions are planned but not available yet." },
    { question: "What if a customer's battery is dead or they forgot their phone?", answer: "The shop can find the customer in its client list and add the cut manually from their profile." },
    { question: "Can a customer cheat by reusing their QR code?", answer: "The QR code is only valid for 60 seconds and it is the shop that scans and records the cut, with the barber and the price. Customers can't add cuts themselves." },
    { question: "Is it really free for the shop?", answer: "The Discovery plan is free with no time limit, for up to 50 customers and 1 barber. The Standard plan costs 10,000 FCFA a month (about 15 euros) and the Pro plan 15,000 FCFA a month, with no commitment." },
  ],
  keywords: ["barbershop loyalty program walk-in", "barber loyalty card no appointments", "walk-in barbershop", "digital loyalty card", "QR code loyalty", "free haircut reward", "Trimya"],
  cta: {
    title: "A loyalty program with no appointments and no paper.",
    text: "Free 14-day demo, activation within 24 h, no commitment.",
    label: "Start the demo",
    href: "/en/contact",
    secondaryLabel: "See pricing",
    secondaryRoute: "pricing",
  },
};

export const WALK_IN_LOYALTY: Record<Locale, ArticleContent> = { fr: FR, en: EN };
