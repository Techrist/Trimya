import type { Locale } from "@/i18n/routes";
import type { ArticleContent } from "../article-kit";

/**
 * Article « Carte de fidélité papier ou digitale ». Seules des fonctions qui
 * existent dans Trimya sont décrites (QR valable 60 s, scan par le salon,
 * seuil de 1 à 20 coupes, plan Découverte gratuit). Les montants des exemples
 * sont des hypothèses, pas des statistiques.
 */

const FR: ArticleContent = {
  intro:
    "Carte en carton tamponnée à la main ou carte sur le téléphone ? Avant de choisir une carte de fidélité coiffeur digitale, il faut comparer honnêtement : le papier a de vraies qualités, et il suffit dans certains salons. Voici ce que chaque solution fait bien, ce qu'elle fait mal, et comment passer de l'une à l'autre sans perdre tes habitués.",
  summary: [
    "La carte en papier est simple, immédiate et ne demande aucun téléphone au client.",
    "Ses limites : elle se perd, se tamponne facilement sans toi et ne t'apprend rien sur tes clients.",
    "Une carte digitale reste sur le téléphone et c'est le salon qui enregistre chaque coupe en scannant.",
    "Tu peux changer en douceur : les cartes papier en cours restent valables jusqu'à leur récompense.",
  ],
  sections: [
    {
      id: "papier",
      title: "Ce que la carte en papier fait bien",
      blocks: [
        { k: "p", t: "Commençons par ses atouts, car ils sont réels. Une carte en carton se comprend en deux secondes : dix cases, ou cinq, et la dernière coupe est offerte. Elle ne demande ni smartphone, ni connexion, ni inscription. Le client la glisse dans son portefeuille et toi, tu la tamponnes pendant qu'il paie." },
        { k: "p", t: "Elle marche avec tous les publics, y compris les enfants accompagnés ou les personnes qui n'aiment pas utiliser leur téléphone. Et son démarrage est immédiat : une commande chez un imprimeur, un tampon, et le programme existe le jour même." },
      ],
    },
    {
      id: "limites",
      title: "Là où le papier montre ses limites",
      blocks: [
        { k: "h3", t: "Elle se perd ou reste à la maison" },
        { k: "p", t: "Un client qui n'a pas sa carte sur lui repart sans tampon, ou en reçoit une nouvelle. Dans le premier cas il se sent lésé, dans le second il repart de zéro avec deux cartes à moitié remplies." },
        { k: "h3", t: "Elle se falsifie facilement" },
        { k: "p", t: "Un tampon standard s'achète partout et une signature s'imite. Chaque fausse case te coûte une partie d'une coupe. Que ta coupe vaille 3 000 FCFA à Douala, 15 € à Lyon ou 25 dollars à Montréal, une récompense indue est une prestation que tu fais sans être payé." },
        { k: "h3", t: "Elle ne t'apprend rien" },
        { k: "p", t: "La carte est dans la poche du client, pas chez toi. Tu ne sais pas combien de personnes ont une carte en cours, qui n'est pas revenu depuis deux mois, ni quel coiffeur fidélise le plus. Tu ne peux pas non plus prévenir un client qu'il lui manque une seule coupe." },
      ],
    },
    {
      id: "digitale",
      title: "Comment fonctionne une carte de fidélité coiffeur digitale",
      blocks: [
        { k: "p", t: "Avec Trimya, le client ouvre app.trimya.app dans le navigateur de son téléphone, sans téléchargement, et crée son compte avec son e-mail et son prénom. L'application affiche un QR code. Après la coupe, le salon le scanne avec Trimya Pro, choisit le coiffeur et saisit le prix : le compteur avance." },
        { k: "p", t: "Deux détails changent la donne face au papier. D'abord, le client ne peut pas ajouter de coupe lui-même : seul le salon enregistre. Ensuite, le QR code n'est valable que 60 secondes, donc une capture d'écran envoyée à un ami ne sert à rien. Quand la coupe offerte est débloquée, le client reçoit une notification." },
        { k: "p", t: "Tu choisis le seuil entre 1 et 20 coupes. Le réglage par défaut est de 4 coupes payées, la 5ᵉ offerte. Si un client a oublié son téléphone, tu peux le retrouver dans ta liste de clients et ajouter la coupe depuis sa fiche." },
      ],
    },
    {
      id: "comparatif",
      title: "Papier ou QR code : le comparatif honnête",
      blocks: [
        { k: "table", head: ["Critère", "Carte en papier", "Carte sur téléphone (Trimya)"], rows: [
          ["Démarrage", "Impression et tampon", "Activation du salon, puis inscription de chaque client"],
          ["Smartphone du client", "Pas nécessaire", "Nécessaire pour afficher le QR code"],
          ["Connexion internet", "Pas nécessaire", "Nécessaire"],
          ["Perte ou oubli", "La progression est souvent perdue", "Progression conservée sur le compte"],
          ["Fraude", "Tampon ou signature imitables", "Enregistrement par le salon, QR valable 60 s"],
          ["Suivi des clients", "Aucun", "Liste des clients et coupes enregistrées"],
          ["Coût", "Impression à renouveler", "Gratuit jusqu'à 50 clients et 1 coiffeur, puis abonnement"],
        ] },
        { k: "p", t: "Le plan Découverte est gratuit, sans limite de durée, pour 50 clients et 1 coiffeur au maximum. Au-delà, le plan Standard coûte 10 000 FCFA par mois (environ 15 €) et le plan Pro 15 000 FCFA par mois. Compare ce montant au prix de quelques coupes dans ta ville pour savoir s'il a du sens chez toi." },
      ],
    },
    {
      id: "quand-papier",
      title: "Quand le papier reste suffisant",
      blocks: [
        { k: "p", t: "Tout le monde n'a pas besoin de changer. Garde le carton si tu reconnais ton salon dans ces situations :" },
        { k: "ul", items: [
          "Tu travailles seul avec un petit cercle d'habitués que tu connais par leur prénom.",
          "Une partie importante de ta clientèle n'a pas de smartphone ou de données mobiles.",
          "La connexion est absente à l'intérieur du salon.",
          "Tu veux seulement tester l'idée d'une récompense pendant quelques semaines.",
        ] },
        { k: "p", t: "À l'inverse, si les cartes se perdent souvent, si plusieurs coiffeurs tamponnent sans contrôle ou si tu aimerais savoir qui ne revient plus, le digital répond à un vrai problème." },
      ],
    },
    {
      id: "passer",
      title: "Passer du papier au téléphone sans frustrer tes habitués",
      blocks: [
        { k: "ol", items: [
          "Active ton salon et fixe le même seuil que sur ta carte actuelle, pour que la règle ne change pas.",
          "Annonce une date à partir de laquelle tu ne distribues plus de nouvelles cartes en papier.",
          "Honore les cartes déjà commencées jusqu'à leur récompense, puis fais passer ces clients au QR code.",
          "Pose une petite affiche près du miroir avec l'adresse app.trimya.app et la règle en une phrase.",
          "Au premier passage, aide le client à créer son compte pendant qu'il attend.",
        ] },
        { k: "p", t: "Si tes clients entrent sans réserver, notre article sur le programme de fidélité pour salon sans rendez-vous détaille le geste au comptoir. Et celui sur les avantages de la carte sur téléphone pour le client t'aidera à lui expliquer ce qu'il y gagne." },
      ],
    },
  ],
  faq: [
    { question: "Une carte de fidélité digitale oblige-t-elle le client à installer une application ?", answer: "Non. L'application client Trimya s'ouvre dans le navigateur. Le client peut l'ajouter à son écran d'accueil s'il le souhaite, et elle est gratuite pour lui." },
    { question: "Puis-je utiliser le papier et le digital en même temps ?", answer: "Oui, pendant une période de transition. Évite seulement de compter la même coupe sur les deux supports, et annonce clairement la date de fin des cartes en carton." },
    { question: "Que se passe-t-il si le client change de téléphone ?", answer: "Sa progression est liée à son compte et non à l'appareil : il se reconnecte avec son adresse e-mail sur le nouveau téléphone." },
    { question: "Où sont stockées les données de mes clients ?", answer: "Les données de Trimya sont hébergées en Europe." },
    { question: "La réservation est-elle obligatoire ?", answer: "Non. La fidélité fonctionne sans réservation. La réservation en ligne est une fonction distincte, incluse dans le plan Pro." },
  ],
  keywords: ["carte de fidélité coiffeur digitale", "carte de fidélité coiffeur papier", "carte à tampons coiffeur", "QR code fidélité", "fidélité salon de coiffure", "Trimya"],
  cta: {
    title: "Essaie la carte de fidélité sur téléphone dans ton salon.",
    text: "Démo gratuite de 14 jours, activation sous 24 h, aucun engagement.",
    label: "Démarrer la démo",
    href: "/contact",
    secondaryLabel: "Voir les tarifs",
    secondaryRoute: "pricing",
  },
};

const EN: ArticleContent = {
  intro:
    "Cardboard stamped by hand, or a card on the customer's phone? The digital vs paper punch card question deserves an honest answer for any barbershop, because paper has real strengths and is enough for some shops. Here is what each option does well, where it falls short, and how to switch without annoying your regulars.",
  summary: [
    "A paper punch card is simple, instant and needs no phone.",
    "Its limits: it gets lost, it is easy to stamp without you and it tells you nothing about your customers.",
    "A digital card lives on the phone, and only the shop records a cut, by scanning.",
    "You can switch gently: paper cards already started stay valid until their reward.",
  ],
  sections: [
    {
      id: "paper",
      title: "What a paper punch card does well",
      blocks: [
        { k: "p", t: "Start with the strengths, because they are real. A cardboard card is understood at a glance: a row of boxes, and the last haircut is free. It needs no smartphone, no signal and no sign-up. The customer slips it into a wallet and you stamp it while they pay." },
        { k: "p", t: "It works with everyone, including children who come with a parent and people who would rather not take their phone out. It is also the fastest thing to launch: order a batch from a printer, find a stamp, and your program exists the same day." },
      ],
    },
    {
      id: "limits",
      title: "Where paper falls short",
      blocks: [
        { k: "h3", t: "It gets lost or stays at home" },
        { k: "p", t: "A customer without their card either leaves with no stamp or gets a new one. In the first case they feel shortchanged; in the second they end up with two half-full cards and start over." },
        { k: "h3", t: "It is easy to fake" },
        { k: "p", t: "A generic stamp is cheap and initials are easy to copy. Every fake box costs you part of a haircut. Whether your cut is 15 pounds in Manchester, 25 dollars in Toronto or 4,000 naira in Lagos, an unearned reward is work you do without being paid." },
        { k: "h3", t: "It teaches you nothing" },
        { k: "p", t: "The card sits in the customer's pocket, not in your shop. You don't know how many cards are in progress, who hasn't been back in two months, or which barber keeps people coming. And you can't tell someone they are only one cut away." },
      ],
    },
    {
      id: "digital",
      title: "How a digital loyalty card works in a barbershop",
      blocks: [
        { k: "p", t: "With Trimya, the customer opens app.trimya.app in the phone's browser, with nothing to download, and signs up with an email and a first name. The app shows a QR code. After the cut, the shop scans it with Trimya Pro, picks the barber and enters the price, and the counter moves forward." },
        { k: "p", t: "Two details make the difference compared with paper. First, the customer can't add a cut on their own: only the shop records it. Second, the QR code is only valid for 60 seconds, so a screenshot sent to a friend is useless. When the free cut unlocks, the customer gets a notification." },
        { k: "p", t: "You choose a threshold from 1 to 20 cuts. The default is 4 paid cuts with the 5th free. If someone forgets their phone, you can find them in your customer list and add the cut from their profile." },
      ],
    },
    {
      id: "comparison",
      title: "Paper vs QR code: a fair comparison",
      blocks: [
        { k: "table", head: ["Criterion", "Paper punch card", "Card on the phone (Trimya)"], rows: [
          ["Getting started", "Printing and a stamp", "Activate the shop, then each customer signs up"],
          ["Customer smartphone", "Not needed", "Needed to show the QR code"],
          ["Internet connection", "Not needed", "Needed"],
          ["Lost or forgotten", "Progress is often lost", "Progress stays on the account"],
          ["Fraud", "Stamps and initials can be copied", "Recorded by the shop, QR valid 60 s"],
          ["Customer follow-up", "None", "Customer list and recorded cuts"],
          ["Cost", "Reprints", "Free up to 50 customers and 1 barber, then a subscription"],
        ] },
        { k: "p", t: "The Discovery plan is free with no time limit, for up to 50 customers and 1 barber. Beyond that, the Standard plan is 10,000 FCFA a month (about 15 euros) and the Pro plan 15,000 FCFA a month. Set that against the price of a few haircuts where you work to see whether it makes sense for you." },
      ],
    },
    {
      id: "when-paper",
      title: "When paper is still enough",
      blocks: [
        { k: "p", t: "Not every shop needs to change. Keep the cardboard if this sounds like you:" },
        { k: "ul", items: [
          "You work alone with a small circle of regulars you know by name.",
          "A large share of your customers have no smartphone or mobile data.",
          "There is no signal inside the shop.",
          "You only want to test the idea of a reward for a few weeks.",
        ] },
        { k: "p", t: "On the other hand, if cards often go missing, if several barbers stamp them with no check, or if you want to know who stopped coming, going digital solves a real problem." },
      ],
    },
    {
      id: "switching",
      title: "Switching from paper to phone without upsetting regulars",
      blocks: [
        { k: "ol", items: [
          "Activate your shop and keep the same threshold as your current card, so the rule doesn't change.",
          "Announce a date after which you stop handing out new paper cards.",
          "Honour the cards already started until their reward, then move those customers to the QR code.",
          "Put a small sign by the mirror with the address app.trimya.app and the rule in one sentence.",
          "On the first visit, help the customer create their account while they wait.",
        ] },
        { k: "p", t: "If your customers walk in without booking, our article on loyalty programs for walk-in barbershops covers the routine at the till. The one on the client benefits of a loyalty card on the phone will help you explain what's in it for them." },
      ],
    },
  ],
  faq: [
    { question: "Does a digital loyalty card force customers to install an app?", answer: "No. The Trimya client app opens in the browser. Customers can add it to their home screen if they like, and it is free for them." },
    { question: "Can I run paper and digital at the same time?", answer: "Yes, during a transition. Just avoid counting the same cut on both, and give a clear end date for the cardboard cards." },
    { question: "What happens if a customer gets a new phone?", answer: "Progress is tied to the account, not the device: they sign in again with their email address on the new phone." },
    { question: "Where is my customers' data stored?", answer: "Trimya data is hosted in Europe." },
    { question: "Is booking required?", answer: "No. Loyalty works without any booking. Online booking is a separate feature, included in the Pro plan." },
  ],
  keywords: ["digital vs paper punch card barbershop", "barber punch card", "digital loyalty card", "QR code loyalty", "barbershop loyalty", "Trimya"],
  cta: {
    title: "Try the phone loyalty card in your shop.",
    text: "Free 14-day demo, activation within 24 h, no commitment.",
    label: "Start the demo",
    href: "/en/contact",
    secondaryLabel: "See pricing",
    secondaryRoute: "pricing",
  },
};

export const PAPER_VS_DIGITAL_CARD: Record<Locale, ArticleContent> = { fr: FR, en: EN };
