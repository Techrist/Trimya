import type { Locale } from "@/i18n/routes";

/**
 * Contenu du guide d'utilisation de Trimya Pro (côté salon). Chaque section
 * décrit des écrans réels de l'app (captures dans /public/guide-pro). Le gras
 * s'écrit **comme ceci**. Les écrans sans capture sont décrits d'après l'app.
 */

export type Block =
  | { k: "figs"; f: [file: string, caption: string][] }
  | { k: "steps"; s: string[] }
  | { k: "p"; t: string }
  | { k: "h"; t: string }
  | { k: "note"; t: string };

export interface GuideSection {
  id: string;
  title: string;
  plan: string;
  intro: string;
  blocks: Block[];
}

const FR: GuideSection[] = [
  {
    id: "demarrer",
    title: "Démarrer : activer le salon",
    plan: "Tous plans",
    intro: "Au premier lancement, Trimya Pro présente ses trois forces : scan QR en 1 seconde, fiche client complète, stats en temps réel.",
    blocks: [
      { k: "figs", f: [["scan-03-pro-accueil", "Écran d'accueil de Trimya Pro"]] },
      { k: "steps", s: [
        "Ouvre **pro.trimya.app** (ou l'app Trimya Pro) et touche **Commencer**.",
        "Connecte-toi avec ton compte salon, ou crée-le en quelques minutes. Un **essai Pro de 14 jours** est offert à la validation.",
        "Si on te l'a remis, saisis ton **code d'activation** (format ABCD-1234) puis touche **Activer le salon**.",
        "Choisis ta langue (FR / EN) en haut à droite si besoin.",
      ] },
      { k: "note", t: "Ton code d'activation reste consultable dans **Profil** (masqué par défaut, bouton « Afficher le code »)." },
    ],
  },
  {
    id: "configurer",
    title: "Configurer ton salon en 10 minutes",
    plan: "Tous plans",
    intro: "Voici l'ordre conseillé pour préparer ton salon la première fois que tu ouvres Trimya Pro. Chaque étape renvoie à la section détaillée plus bas.",
    blocks: [
      { k: "h", t: "1. Active ton salon" },
      { k: "figs", f: [["scan-03-pro-accueil", "Premier écran de Trimya Pro"]] },
      { k: "p", t: "Ouvre **pro.trimya.app**, touche **Commencer**, connecte-toi et saisis ton **code d'activation** (voir « Démarrer »). Ton essai Pro de 14 jours démarre à la validation." },
      { k: "h", t: "2. Complète le profil : logo, position, e-mail" },
      { k: "figs", f: [["profil", "Onglet Profil : logo, code d'activation (masqué), position et e-mail"]] },
      { k: "steps", s: [
        "Ouvre l'onglet **Profil** (en bas à droite).",
        "Touche **Tape pour ajouter un logo** et choisis l'image de ton salon.",
        "Dans **Position du salon**, tape ton adresse, ton quartier ou ta ville, touche **Chercher**, puis choisis le bon résultat. Laisse **Apparaître sur la carte** activé pour que les clients te trouvent.",
        "Ajoute, si tu veux, un **e-mail de contact** (jamais visible des clients) et touche **Enregistrer**.",
      ] },
      { k: "h", t: "3. Règle tes horaires" },
      { k: "figs", f: [["horaires", "Horaires d'ouverture et fermetures exceptionnelles"]] },
      { k: "p", t: "Toujours dans **Profil**, active chaque jour d'ouverture, touche **Modifier** pour fixer l'horaire, et déclare tes fermetures exceptionnelles (congés, fêtes)." },
      { k: "h", t: "4. Ajoute tes coiffeurs" },
      { k: "figs", f: [["config-coiffeurs", "Profil → Mes coiffeurs"], ["config-nouveau-coiffeur", "Le formulaire « Nouveau coiffeur »"]] },
      { k: "steps", s: [
        "Dans **Profil → Mon équipe**, touche **Mes coiffeurs**.",
        "Touche **+** en haut à droite.",
        "Ajoute une **photo** (facultatif), saisis le **prénom**, puis touche **Créer le coiffeur**. Répète pour chaque coiffeur : tu devras en choisir un à chaque coupe enregistrée.",
      ] },
      { k: "h", t: "5. Choisis ta récompense et ton prix d'abonnement" },
      { k: "figs", f: [["profil-recompense-apercu", "Seuil de récompense et aperçu"]] },
      { k: "p", t: "Dans **Récompense fidélité**, indique après combien de coupes payées la suivante est offerte (4 par défaut : la 5ᵉ offerte). Si tu proposes l'abonnement coupes illimitées (plan Pro), règle aussi son **prix mensuel**." },
      { k: "h", t: "6. Crée une première offre (facultatif)" },
      { k: "figs", f: [["offre-nouvelle", "Création d'une offre spéciale"]] },
      { k: "p", t: "Dans **Mes offres spéciales**, touche **Nouvelle offre** pour attirer tes premiers clients (par exemple une remise en début de semaine, quand le salon est calme)." },
      { k: "h", t: "7. Fais un premier scan test" },
      { k: "figs", f: [["scan-02-client-qr", "Le client affiche son QR code"], ["scan-07-pro-coupe-ajoutee", "La coupe est ajoutée"]] },
      { k: "p", t: "Crée un compte client avec ton propre e-mail sur **app.trimya.app**, affiche ton QR code et scanne-le depuis l'onglet **Scanner** pour voir le parcours complet, de la coupe à la notification." },
      { k: "h", t: "8. Invite tes premiers clients" },
      { k: "p", t: "Explique la règle à tes clients au comptoir : ils ouvrent **app.trimya.app** sur leur téléphone, s'inscrivent avec leur e-mail et leur prénom, puis te montrent leur QR code après chaque coupe. Un petit panneau près du miroir qui rappelle l'adresse **app.trimya.app** facilite l'adoption." },
      { k: "note", t: "Tu peux modifier chacun de ces réglages à tout moment depuis l'onglet **Profil**." },
    ],
  },
  {
    id: "scanner",
    title: "Scanner un client et enregistrer une coupe",
    plan: "Tous plans",
    intro: "C'est le geste principal : à chaque coupe, tu scannes le QR du client. Aucune carte papier.",
    blocks: [
      { k: "figs", f: [["scan-02-client-qr", "Le client ouvre « Mon QR code »"], ["scanner-camera", "Onglet Scanner : caméra prête"]] },
      { k: "steps", s: [
        "Demande au client d'ouvrir son écran **Mon QR code**.",
        "Dans l'onglet **Scanner**, autorise la caméra si demandé, puis centre le QR dans le cadre.",
        "Le client est identifié (nom, téléphone, progression sur sa carte).",
      ] },
      { k: "figs", f: [["scan-06-pro-prix", "Choix du coiffeur et du prix"], ["scan-07-pro-coupe-ajoutee", "Coupe ajoutée"]] },
      { k: "steps", s: [
        "Choisis le **coiffeur** (obligatoire).",
        "Saisis le **prix de la coupe** en FCFA.",
        "Touche **Ajouter la coupe** : la carte du client avance d'un cran et il reçoit une notification.",
        "Touche **Scanner un autre client** pour continuer.",
      ] },
      { k: "note", t: "QR invalide ou expiré ? Demande au client d'afficher son code à jour. Tu peux aussi retrouver le client dans l'onglet Clients et utiliser **Ajouter une coupe**." },
    ],
  },
  {
    id: "recompense",
    title: "Récompense de fidélité",
    plan: "Tous plans",
    intro: "Quand le client atteint le seuil (par défaut 4 coupes payées), la coupe suivante est offerte.",
    blocks: [
      { k: "figs", f: [["scan-10-pro-recompense", "Récompense débloquée à la 4ᵉ coupe"]] },
      { k: "steps", s: [
        "À la dernière coupe du cycle, l'écran affiche **Récompense débloquée** et le client est notifié.",
        "À sa visite suivante, ouvre sa fiche (onglet Clients) et touche **Valider la coupe offerte**.",
        "La coupe offerte apparaît dans l'historique et compte dans « Récompenses ».",
      ] },
      { k: "note", t: "Le seuil se règle dans **Profil → Récompense fidélité**." },
    ],
  },
  {
    id: "clients",
    title: "Gérer tes clients",
    plan: "Tous plans",
    intro: "L'onglet **Clients** liste tes clients fidèles, avec recherche (prénom ou numéro) et tri : Récent, Progression, Fidèles, Prénom.",
    blocks: [
      { k: "figs", f: [["clients-liste", "Liste des clients"], ["client-fiche-haut", "Fiche client : progression, stats"], ["client-fiche-bas", "Actions, notes, historique"]] },
      { k: "steps", s: [
        "Touche un client pour ouvrir sa **fiche** : coupes, récompenses, dernière visite.",
        "**Marquer VIP** pour repérer tes meilleurs clients.",
        "Écris des **notes privées** (ex : préfère shampoing menthe, anniversaire en juin) ; elles s'enregistrent seules.",
        "Consulte l'**historique des visites** : coupe payante ou offerte, date, coiffeur.",
      ] },
    ],
  },
  {
    id: "abonnement",
    title: "Abonnement coupes illimitées",
    plan: "Plan Pro",
    intro: "Pour un client qui paie un forfait mensuel de coupes illimitées (30 jours).",
    blocks: [
      { k: "steps", s: [
        "Ouvre la fiche du client et touche **Activer l'abonnement** (après paiement au salon).",
        "Le prix mensuel est pré-rempli : il se règle dans **Profil → Prix mensuel d'abonnement**.",
        "Tu peux ensuite **Prolonger** ou **Annuler** l'abonnement ; la date d'expiration est affichée.",
      ] },
    ],
  },
  {
    id: "messages",
    title: "Écrire à un client",
    plan: "Plan Standard et +",
    intro: "Deux façons de contacter un client depuis sa fiche.",
    blocks: [
      { k: "figs", f: [["message-rapide", "Message rapide avec modèles"], ["messages-liste", "Onglet Messages"]] },
      { k: "steps", s: [
        "**Message rapide** : une notification push avec modèles (Promo, Anniversaire, Tu nous manques) ou texte personnalisé (titre + message, 300 caractères max). Touche **Envoyer le message**.",
        "**Conversation** : un chat privé avec le client ; retrouve toutes les discussions dans l'onglet **Messages**.",
      ] },
      { k: "note", t: "Si le client a désactivé les notifications ou n'a pas encore ouvert l'app, un avertissement s'affiche." },
    ],
  },
  {
    id: "rdv",
    title: "Rendez-vous et demandes à domicile",
    plan: "Plan Pro",
    intro: "L'onglet **RDV** reçoit les réservations faites par les clients depuis leur app.",
    blocks: [
      { k: "figs", f: [["rdv-liste", "RDV : En attente / À venir / Passés"], ["demandes-domicile", "Demandes à domicile"]] },
      { k: "steps", s: [
        "**En attente** : ouvre une demande puis confirme, **propose un autre créneau** ou refuse (raison facultative).",
        "**À venir** : les RDV confirmés. Après le passage, touche **Marquer comme honoré**, ou **Client absent**.",
        "**Passés** : l'historique.",
      ] },
      { k: "h", t: "Traiter une demande en détail" },
      { k: "steps", s: [
        "Lis la demande : client, date, heure, prestation (Coupe, Barbe, Coloration, Autre) et éventuelle **note du client**.",
        "**Confirmer** : le client est notifié, le RDV passe dans « À venir ».",
        "**Proposer un autre créneau** : choisis une nouvelle date/heure ; le statut devient « Contre-proposition envoyée ».",
        "**Refuser** : indique une raison (facultative) ; le client la voit.",
        "Le jour J : **Marquer comme honoré**, ou **Client absent** (RDV marqué annulé, retrouvable dans « Passés »).",
      ] },
      { k: "h", t: "Coupe à domicile" },
      { k: "p", t: "Touche la carte **Demandes à domicile**. Pour chaque demande (client, coiffeur demandé, créneau, adresse, précisions) : **Confirmer**, **Proposer une alternative** (autre coiffeur ou créneau + message), **Refuser**, puis **Marquer comme terminée**." },
      { k: "note", t: "Les horaires d'ouverture (voir « Profil du salon ») déterminent les créneaux proposés aux clients." },
    ],
  },
  {
    id: "queue",
    title: "File d'attente « en route »",
    plan: "Plan Standard et +",
    intro: "Les clients peuvent signaler depuis leur app qu'ils sont en route vers ton salon, avec une heure d'arrivée estimée. Tu anticipes l'affluence.",
    blocks: [
      { k: "steps", s: [
        "Sur l'écran **Scanner**, touche le bouton orange **En route** en haut à droite.",
        "L'écran **File d'attente** liste les clients **En route** avec leur statut : *Arrive bientôt* ou *En retard de X min*.",
        "Quand le client est là, touche **Arrivé** ; il passe dans « Arrivés récents ».",
        "Pour retirer un signal, touche **Annuler** puis confirme.",
      ] },
      { k: "note", t: "Cette fonction n'apparaît pas en plan Découverte." },
    ],
  },
  {
    id: "equipe",
    title: "Ton équipe de coiffeurs",
    plan: "Tous plans (stats par coiffeur : Pro)",
    intro: "Chaque coupe est attribuée à un coiffeur, ce qui permet de suivre la performance de chacun.",
    blocks: [
      { k: "figs", f: [["coiffeurs-liste", "Mes coiffeurs"], ["coiffeur-fiche", "Fiche d'un coiffeur"], ["stats-par-coiffeur", "Stats par coiffeur"]] },
      { k: "steps", s: [
        "**Profil → Mes coiffeurs**, puis **+** pour en ajouter.",
        "Touche un coiffeur pour modifier son **prénom**, sa **photo**, ou le **désactiver** (ses anciennes coupes restent dans les stats).",
        "**Stats par coiffeur** : classement par nombre de coupes, chiffre d'affaires et note moyenne des clients, par jour, semaine, mois ou total.",
      ] },
    ],
  },
  {
    id: "stats",
    title: "Statistiques du salon",
    plan: "Tous plans",
    intro: "Un aperçu s'affiche dans Profil ; touche **Voir toutes les statistiques** pour le détail en temps réel.",
    blocks: [
      { k: "figs", f: [["statistiques", "Coupes du jour, semaine, mois, récompenses, clients fidèles, VIP"]] },
    ],
  },
  {
    id: "profil",
    title: "Profil du salon : position, horaires, offres, plan",
    plan: "Tous plans",
    intro: "L'onglet **Profil** regroupe la configuration du salon.",
    blocks: [
      { k: "figs", f: [["profil", "Logo, code d'activation, position, e-mail"]] },
      { k: "steps", s: [
        "**Logo** : touche « Tape pour ajouter un logo ».",
        "**Position du salon** : cherche ton adresse ; active **Apparaître sur la carte** pour que les clients te trouvent (l'adresse est publique).",
        "**E-mail de contact** (facultatif, jamais visible des clients).",
      ] },
      { k: "h", t: "Horaires d'ouverture" },
      { k: "figs", f: [["horaires", "Horaires hebdomadaires"]] },
      { k: "p", t: "Active ou désactive chaque jour et touche **Modifier** pour changer l'horaire. Les **fermetures exceptionnelles** (congés, fêtes) se déclarent juste en dessous." },
      { k: "h", t: "Mes offres spéciales" },
      { k: "figs", f: [["offres-liste", "Mes offres"], ["offre-nouvelle", "Créer une offre"]] },
      { k: "steps", s: [
        "Touche **Nouvelle offre**.",
        "Donne un **titre**, choisis le type de remise (Pourcentage, Montant, Prix fixe) et sa valeur.",
        "Sélectionne les **jours concernés** (aucun = tous) et la **durée** (7, 14, 30 ou 90 jours), ajoute des conditions si besoin.",
        "Publie : l'offre est visible des clients dans l'app et sur la carte. Tu appliques la remise au comptoir.",
      ] },
      { k: "h", t: "Plan, prix d'abonnement et seuil" },
      { k: "figs", f: [["profil-plan-horaires", "Mon plan et horaires"], ["profil-recompense-apercu", "Récompense fidélité et aperçu"]] },
      { k: "p", t: "La carte **Mon plan** indique le plan actuel et son expiration. Règle aussi le **seuil de récompense** et le **prix mensuel d'abonnement**." },
    ],
  },
  {
    id: "reglages",
    title: "Notifications, langue et déconnexion",
    plan: "Tous plans",
    intro: "Les derniers réglages se trouvent en bas de l'onglet Profil.",
    blocks: [
      { k: "figs", f: [["profil-equipe-langue", "Notifications push et langue"], ["profil-bas", "Légal et déconnexion"]] },
      { k: "steps", s: [
        "**Notifications push** : active-les pour être alerté à chaque message client.",
        "**Langue** : Français ou English.",
        "**Quitter le mode salon** te déconnecte ; il faudra te reconnecter.",
      ] },
    ],
  },
  {
    id: "proprietaire",
    title: "Espace propriétaire (plans Entreprise)",
    plan: "Entreprise Standard / Pro",
    intro: "Si tu possèdes plusieurs salons (jusqu'à 5 en Entreprise Standard), connecte-toi avec ton compte propriétaire : trois onglets, Accueil, Salons et Profil.",
    blocks: [
      { k: "h", t: "Vue d'ensemble" },
      { k: "p", t: "Statistiques consolidées : nombre de salons et de clients, coupes et chiffre d'affaires sur 30 jours, top salon, abonnements actifs et CA du mois, signaux « en route » du jour, horaires configurés. Ton plan et son expiration s'affichent en haut." },
      { k: "h", t: "Gérer tes salons" },
      { k: "steps", s: [
        "Onglet **Salons** : liste avec statut (Activé, En attente, Désactivé).",
        "**Créer un salon** : nom, ville, téléphone (facultatif), e-mail et mot de passe de connexion. Communique-les ensuite au salon.",
        "Touche un salon pour sa **fiche** : clients, coupes et CA sur 30 jours, abonnements, file d'attente, horaires, notes clients, code d'activation.",
        "Tu peux **changer le mot de passe** de connexion d'un salon que tu as créé.",
      ] },
      { k: "h", t: "Transférer un coiffeur" },
      { k: "p", t: "Dans **Salons → Transférer un coiffeur** : choisis le coiffeur, le salon de destination et confirme. Son historique de coupes reste rattaché à l'ancien salon ; ses notes le suivent. Utile à partir de 2 salons." },
      { k: "h", t: "Mon compte" },
      { k: "p", t: "Nom, e-mail, téléphone, mot de passe, renouvellement du plan (WhatsApp ou e-mail du support) et déconnexion." },
    ],
  },
];

const EN: GuideSection[] = [
  {
    id: "demarrer",
    title: "Getting started: activate your salon",
    plan: "All plans",
    intro: "On first launch, Trimya Pro shows its three strengths: 1-second QR scan, a complete client profile and real-time stats.",
    blocks: [
      { k: "figs", f: [["scan-03-pro-accueil", "Trimya Pro welcome screen"]] },
      { k: "steps", s: [
        "Open **pro.trimya.app** (or the Trimya Pro app) and tap **Get started**.",
        "Sign in with your salon account, or create it in a few minutes. A **14-day Pro trial** is included once validated.",
        "If you were given one, enter your **activation code** (format ABCD-1234) and tap **Activate salon**.",
        "Pick your language (FR / EN) at the top right if needed.",
      ] },
      { k: "note", t: "You can find your activation code in **Profile** (hidden by default, use the “Show code” button)." },
    ],
  },
  {
    id: "configurer",
    title: "Set up your salon in 10 minutes",
    plan: "All plans",
    intro: "Here is the recommended order to prepare your salon the first time you open Trimya Pro. Each step points to the detailed section further down.",
    blocks: [
      { k: "h", t: "1. Activate your salon" },
      { k: "figs", f: [["scan-03-pro-accueil", "First Trimya Pro screen"]] },
      { k: "p", t: "Open **pro.trimya.app**, tap **Get started**, sign in and enter your **activation code** (see “Getting started”). Your 14-day Pro trial begins at validation." },
      { k: "h", t: "2. Complete the profile: logo, location, email" },
      { k: "figs", f: [["profil", "Profile tab: logo, activation code (hidden), location and email"]] },
      { k: "steps", s: [
        "Open the **Profile** tab (bottom right).",
        "Tap **Tap to add a logo** and choose your salon's image.",
        "Under **Salon location**, type your address, neighbourhood or city, tap **Search**, then pick the right result. Leave **Show on the map** on so clients can find you.",
        "Optionally add a **contact email** (never shown to clients) and tap **Save**.",
      ] },
      { k: "h", t: "3. Set your opening hours" },
      { k: "figs", f: [["horaires", "Opening hours and exceptional closures"]] },
      { k: "p", t: "Still in **Profile**, switch on each opening day, tap **Edit** to set the hours, and declare exceptional closures (holidays, events)." },
      { k: "h", t: "4. Add your barbers" },
      { k: "figs", f: [["config-coiffeurs", "Profile → My barbers"], ["config-nouveau-coiffeur", "The “New barber” form"]] },
      { k: "steps", s: [
        "In **Profile → My team**, tap **My barbers**.",
        "Tap **+** at the top right.",
        "Add a **photo** (optional), enter the **first name**, then tap **Create barber**. Repeat for each barber: you will pick one for every cut you record.",
      ] },
      { k: "h", t: "5. Choose your reward and subscription price" },
      { k: "figs", f: [["profil-recompense-apercu", "Reward threshold and overview"]] },
      { k: "p", t: "Under **Loyalty reward**, set how many paid cuts earn the next one free (4 by default: the 5th is free). If you offer the unlimited-haircut subscription (Pro plan), also set its **monthly price**." },
      { k: "h", t: "6. Create a first offer (optional)" },
      { k: "figs", f: [["offre-nouvelle", "Creating a special offer"]] },
      { k: "p", t: "Under **My special offers**, tap **New offer** to attract your first clients (for example a discount early in the week, when the salon is quiet)." },
      { k: "h", t: "7. Do a first test scan" },
      { k: "figs", f: [["scan-02-client-qr", "The client shows their QR code"], ["scan-07-pro-coupe-ajoutee", "The cut is added"]] },
      { k: "p", t: "Create a client account with your own email at **app.trimya.app**, show your QR code and scan it from the **Scanner** tab to see the whole journey, from the cut to the notification." },
      { k: "h", t: "8. Invite your first clients" },
      { k: "p", t: "Explain the rule to your clients at the counter: they open **app.trimya.app** on their phone, sign up with their email and first name, then show you their QR code after every cut. A small sign by the mirror with the **app.trimya.app** address helps adoption." },
      { k: "note", t: "You can change any of these settings at any time from the **Profile** tab." },
    ],
  },
  {
    id: "scanner",
    title: "Scan a client and record a haircut",
    plan: "All plans",
    intro: "This is the main gesture: for every haircut, you scan the client's QR code. No paper card.",
    blocks: [
      { k: "figs", f: [["scan-02-client-qr", "The client opens “My QR code”"], ["scanner-camera", "Scanner tab: camera ready"]] },
      { k: "steps", s: [
        "Ask the client to open their **My QR code** screen.",
        "In the **Scanner** tab, allow the camera if asked, then centre the QR code in the frame.",
        "The client is identified (name, phone, progress on their card).",
      ] },
      { k: "figs", f: [["scan-06-pro-prix", "Choose the barber and the price"], ["scan-07-pro-coupe-ajoutee", "Haircut added"]] },
      { k: "steps", s: [
        "Choose the **barber** (required).",
        "Enter the **haircut price** in FCFA.",
        "Tap **Add haircut**: the client's card moves up one step and they get a notification.",
        "Tap **Scan another client** to continue.",
      ] },
      { k: "note", t: "Invalid or expired QR code? Ask the client to show an up-to-date code. You can also find the client in the Clients tab and use **Add a haircut**." },
    ],
  },
  {
    id: "recompense",
    title: "Loyalty reward",
    plan: "All plans",
    intro: "When the client reaches the threshold (4 paid haircuts by default), the next haircut is free.",
    blocks: [
      { k: "figs", f: [["scan-10-pro-recompense", "Reward unlocked on the 4th haircut"]] },
      { k: "steps", s: [
        "On the last haircut of the cycle, the screen shows **Reward unlocked** and the client is notified.",
        "On their next visit, open their profile (Clients tab) and tap **Validate free haircut**.",
        "The free haircut appears in the history and counts under “Rewards”.",
      ] },
      { k: "note", t: "Set the threshold in **Profile → Loyalty reward**." },
    ],
  },
  {
    id: "clients",
    title: "Manage your clients",
    plan: "All plans",
    intro: "The **Clients** tab lists your loyal clients, with search (first name or number) and sorting: Recent, Progress, Most loyal, First name.",
    blocks: [
      { k: "figs", f: [["clients-liste", "Client list"], ["client-fiche-haut", "Client profile: progress, stats"], ["client-fiche-bas", "Actions, notes, history"]] },
      { k: "steps", s: [
        "Tap a client to open their **profile**: haircuts, rewards, last visit.",
        "**Mark as VIP** to spot your best clients.",
        "Write **private notes** (e.g. likes mint shampoo, birthday in June); they save automatically.",
        "Check the **visit history**: paid or free haircut, date, barber.",
      ] },
    ],
  },
  {
    id: "abonnement",
    title: "Unlimited haircut subscription",
    plan: "Pro plan",
    intro: "For a client who pays a monthly pass for unlimited haircuts (30 days).",
    blocks: [
      { k: "steps", s: [
        "Open the client's profile and tap **Activate subscription** (after payment at the salon).",
        "The monthly price is pre-filled: set it in **Profile → Monthly subscription price**.",
        "You can then **Extend** or **Cancel** the subscription; the expiry date is shown.",
      ] },
    ],
  },
  {
    id: "messages",
    title: "Message a client",
    plan: "Standard plan and above",
    intro: "Two ways to contact a client from their profile.",
    blocks: [
      { k: "figs", f: [["message-rapide", "Quick message with templates"], ["messages-liste", "Messages tab"]] },
      { k: "steps", s: [
        "**Quick message**: a push notification with templates (Promo, Birthday, We miss you) or custom text (title + message, 300 characters max). Tap **Send message**.",
        "**Conversation**: a private chat with the client; find all discussions in the **Messages** tab.",
      ] },
      { k: "note", t: "If the client turned notifications off or hasn't opened the app yet, a warning is shown." },
    ],
  },
  {
    id: "rdv",
    title: "Appointments and at-home requests",
    plan: "Pro plan",
    intro: "The **Appointments** tab receives the bookings clients make from their app.",
    blocks: [
      { k: "figs", f: [["rdv-liste", "Appointments: Pending / Upcoming / Past"], ["demandes-domicile", "At-home requests"]] },
      { k: "steps", s: [
        "**Pending**: open a request, then confirm it, **suggest another slot** or decline (reason optional).",
        "**Upcoming**: confirmed appointments. After the visit, tap **Mark as honoured**, or **Client no-show**.",
        "**Past**: the history.",
      ] },
      { k: "h", t: "Handling a request in detail" },
      { k: "steps", s: [
        "Read the request: client, date, time, service (Haircut, Beard, Colour, Other) and any **client note**.",
        "**Confirm**: the client is notified and the appointment moves to “Upcoming”.",
        "**Suggest another slot**: pick a new date/time; the status becomes “Counter-proposal sent”.",
        "**Decline**: give a reason (optional); the client sees it.",
        "On the day: **Mark as honoured**, or **Client no-show** (appointment marked cancelled, found under “Past”).",
      ] },
      { k: "h", t: "At-home haircuts" },
      { k: "p", t: "Tap the **At-home requests** card. For each request (client, requested barber, slot, address, details): **Confirm**, **Suggest an alternative** (another barber or slot + message), **Decline**, then **Mark as completed**." },
      { k: "note", t: "Opening hours (see “Salon profile”) set the slots offered to clients." },
    ],
  },
  {
    id: "queue",
    title: "“On my way” queue",
    plan: "Standard plan and above",
    intro: "Clients can signal from their app that they are on their way to your salon, with an estimated arrival time. You can plan for the rush.",
    blocks: [
      { k: "steps", s: [
        "On the **Scanner** screen, tap the orange **On my way** button at the top right.",
        "The **Queue** screen lists clients **on their way** with their status: *Arriving soon* or *Late by X min*.",
        "When the client is there, tap **Arrived**; they move to “Recent arrivals”.",
        "To remove a signal, tap **Cancel** and confirm.",
      ] },
      { k: "note", t: "This feature does not appear on the Discovery plan." },
    ],
  },
  {
    id: "equipe",
    title: "Your team of barbers",
    plan: "All plans (stats per barber: Pro)",
    intro: "Every haircut is assigned to a barber, so you can track each one's performance.",
    blocks: [
      { k: "figs", f: [["coiffeurs-liste", "My barbers"], ["coiffeur-fiche", "A barber's profile"], ["stats-par-coiffeur", "Stats per barber"]] },
      { k: "steps", s: [
        "**Profile → My barbers**, then **+** to add one.",
        "Tap a barber to edit their **first name**, **photo**, or **deactivate** them (their past haircuts stay in the stats).",
        "**Stats per barber**: ranking by number of haircuts, revenue and average client rating, by day, week, month or all time.",
      ] },
    ],
  },
  {
    id: "stats",
    title: "Salon statistics",
    plan: "All plans",
    intro: "A preview appears in Profile; tap **See all statistics** for the real-time detail.",
    blocks: [
      { k: "figs", f: [["statistiques", "Haircuts today, this week, this month, rewards, loyal clients, VIP"]] },
    ],
  },
  {
    id: "profil",
    title: "Salon profile: location, hours, offers, plan",
    plan: "All plans",
    intro: "The **Profile** tab gathers your salon settings.",
    blocks: [
      { k: "figs", f: [["profil", "Logo, activation code, location, e-mail"]] },
      { k: "steps", s: [
        "**Logo**: tap “Tap to add a logo”.",
        "**Salon location**: search your address; turn on **Show on the map** so clients can find you (the address is public).",
        "**Contact e-mail** (optional, never shown to clients).",
      ] },
      { k: "h", t: "Opening hours" },
      { k: "figs", f: [["horaires", "Weekly hours"]] },
      { k: "p", t: "Turn each day on or off and tap **Edit** to change its hours. **Special closures** (holidays, events) are declared just below." },
      { k: "h", t: "My special offers" },
      { k: "figs", f: [["offres-liste", "My offers"], ["offre-nouvelle", "Create an offer"]] },
      { k: "steps", s: [
        "Tap **New offer**.",
        "Give it a **title**, choose the discount type (Percentage, Amount, Fixed price) and its value.",
        "Select the **days** it applies to (none = every day) and the **duration** (7, 14, 30 or 90 days), add conditions if needed.",
        "Publish: clients see the offer in the app and on the map. You apply the discount at the counter.",
      ] },
      { k: "h", t: "Plan, subscription price and threshold" },
      { k: "figs", f: [["profil-plan-horaires", "My plan and hours"], ["profil-recompense-apercu", "Loyalty reward and overview"]] },
      { k: "p", t: "The **My plan** card shows your current plan and its expiry. Also set the **reward threshold** and the **monthly subscription price**." },
    ],
  },
  {
    id: "reglages",
    title: "Notifications, language and sign-out",
    plan: "All plans",
    intro: "The last settings are at the bottom of the Profile tab.",
    blocks: [
      { k: "figs", f: [["profil-equipe-langue", "Push notifications and language"], ["profil-bas", "Legal and sign-out"]] },
      { k: "steps", s: [
        "**Push notifications**: turn them on to be alerted for every client message.",
        "**Language**: French or English.",
        "**Leave salon mode** signs you out; you will need to sign in again.",
      ] },
    ],
  },
  {
    id: "proprietaire",
    title: "Owner area (Enterprise plans)",
    plan: "Enterprise Standard / Pro",
    intro: "If you own several salons (up to 5 on Enterprise Standard), sign in with your owner account: three tabs, Home, Salons and Profile.",
    blocks: [
      { k: "h", t: "Overview" },
      { k: "p", t: "Consolidated statistics: number of salons and clients, haircuts and revenue over 30 days, top salon, active subscriptions and this month's revenue, today's “on my way” signals, configured hours. Your plan and its expiry show at the top." },
      { k: "h", t: "Manage your salons" },
      { k: "steps", s: [
        "**Salons** tab: list with status (Activated, Pending, Disabled).",
        "**Create a salon**: name, city, phone (optional), sign-in e-mail and password. Then pass them on to the salon.",
        "Tap a salon for its **profile**: clients, haircuts and revenue over 30 days, subscriptions, queue, hours, client ratings, activation code.",
        "You can **change the sign-in password** of a salon you created.",
      ] },
      { k: "h", t: "Transfer a barber" },
      { k: "p", t: "In **Salons → Transfer a barber**: choose the barber, the destination salon and confirm. Their haircut history stays with the former salon; their ratings follow them. Useful from 2 salons." },
      { k: "h", t: "My account" },
      { k: "p", t: "Name, e-mail, phone, password, plan renewal (support via WhatsApp or e-mail) and sign-out." },
    ],
  },
];

export const GUIDE_SECTIONS: Record<Locale, GuideSection[]> = { fr: FR, en: EN };
