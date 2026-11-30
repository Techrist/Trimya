# Refonte UX/UI de www.trimya.app — rapport (30 novembre 2026)

Branche `refonte-ux`. **Rien n'est commité ni déployé.** Un push sur `main` mettrait en production.

Périmètre : le site Next.js (`admin/`) — pages publiques, connexion et console. Les applications
`app.trimya.app` et `pro.trimya.app` (Expo) et les emails n'ont pas été modifiés.

## 1. Modifications graphiques
- Thème sombre remplacé par un thème clair. Orange `#FF5722`, jaune `#FFEB3B`, charbon et logo conservés.
  Des versions foncées de l'orange et de l'ambre sont réservées au texte, pour le contraste.
- Titres en **Bricolage Grotesque** (nouvelle police) ; texte courant toujours en Geist.
- Motifs propres à la marque : les trois traits de vitesse du logo, un surlignage jaune, la carte tamponnée.
- Reprise de la référence : grande scène arrondie, téléphones qui se fondent vers le bas, ombres légères.

## 2. Pages restructurées
| Page | Composition |
|---|---|
| Accueil | Titre asymétrique, trois téléphones, deux « portes » d'application, carte interactive, profils en lignes, chiffres, bloc local |
| Clients, Salons | Fonctionnalités regroupées par moment d'usage, au lieu de grilles de cartes |
| Chaînes | Mosaïque inégale, deux plans contrastés |
| Tarifs | Trois colonnes, plans chaînes en lignes, accordéon |
| FAQ, Contact | Colonne latérale, formulaire structuré (formulaire d'abord sur mobile) |
| Confidentialité, CGU, CGU Pro | Sommaire automatique et colonne de lecture |
| 404 | Nouvelle page |
| Connexion | Panneau de marque et formulaire |
| Console (17 écrans) | Navigation groupée, cartes, graphiques et titres harmonisés ; tableaux en fiches sur téléphone |

## 3. Nouveaux composants
`Brand`, `PageHero`, `SectionHeading`, `Kicker`, `ButtonLink`, `FeatureGroups`, `Steps`, `FaqList`,
`LoyaltyDemo`, `LegalToc`, écrans illustrés (`visuals.tsx`), thème de graphiques (`chart-theme.ts`),
boîtes de dialogue (`lib/dialog.ts`).

## 4. Améliorations UX
- Menus mobiles fermables par Échap, lien « Aller au contenu », focus visible.
- Les `window.confirm` / `alert` de la console sont remplacés par des boîtes de dialogue ; « Annuler » a le focus.
- Apparitions au défilement en CSS, désactivées si le système demande moins d'animations.
- États de chargement du formulaire et de la vérification d'accès.
- Espaces manquants corrigés dans l'accueil, la confidentialité et les CGU Pro.

## Changements de texte
Titres et introductions de groupes ajoutés (« Fidéliser », « Au salon »…), textes de la page 404,
de la carte interactive et des écrans illustrés. « ★ Populaire » devient « Populaire » ; la phrase
de fin de FAQ est reformulée. Les écrans illustrés montrent des noms et des chiffres **fictifs**.

## 5. Scénarios
1. **Découverte sur mobile** : accueil, menu, scans jusqu'à la coupe offerte, tarifs, question sur l'essai.
2. **Demande d'une chaîne** : page Chaînes, formulaire, blocage sans consentement, erreur serveur, confirmation.
3. **Administration** : mot de passe refusé, vue d'ensemble, validation d'une demande, recherche,
   désactivation d'un salon avec confirmation, menu mobile, paiements.

## 6. Captures
| Dossier | Contenu |
|---|---|
| `scenario-01/` à `scenario-03/` | 7, 5 et 12 captures |
| `pages/` | 12 pages publiques en 1440, 1024, 768 et 390 px (accueil : `accueil-desktop.png`, `accueil-mobile.png`) |
| `pages-console/` | 17 écrans en 1440 et 375 px |
| `avant/` | Ancienne version |
| `avant-apres/` | 6 comparaisons |

**Conditions des captures.** Pages publiques et scénarios 1 et 2 : build de production exécuté en local ;
l'API de contact est interceptée (aucun email envoyé). Console et scénario 3 : copie temporaire du code
avec **Firebase et les API simulés et des données fictives**. Aucune donnée de production n'a été lue ni
modifiée. La version « avant » des pages publiques vient du site en ligne.

## 7. Tests
| Test | Résultat |
|---|---|
| Vérification TypeScript et build de production | Réussis |
| Pages publiques : 12 pages × 5 largeurs (1440, 1024, 768, 390, 375) | Aucun débordement, liens internes et ancres valides ; seule erreur console : le 404 voulu |
| Console : 17 écrans × 4 largeurs | Aucun débordement de page ni erreur console |
| Trois scénarios | 19 contrôles réussis |
| Dialogues | Fiche propriétaire : annuler et confirmer vérifiés (4). Fiche salon : confirmation vérifiée (4) |
| Contraste WCAG AA | 2762 textes mesurés, aucun sous le seuil ; 10 textes sur dégradé non mesurés |
| Textes et liens comparés au site en ligne | Aucun lien perdu ; seuls écarts de texte : ceux listés plus haut et la numérotation des trois étapes |
| ESLint (hors API) | 28 signalements avant, 21 après, aucun nouveau |

## Retouches après revue
- Hero, footer et sections à fond en pleine largeur ; leur contenu s'arrête aux limites de la barre du menu
  (menu inchangé).
- Petits surtitres et traits de vitesse retirés de toutes les pages publiques.
- Hero d'accueil à la hauteur de l'écran ; contenu descendu, bas des téléphones hors de l'écran.
- Numéros des étapes qui débordaient sur mobile corrigés.
- Contrôles après ces retouches : 235 sections alignées sans écart (5 largeurs), hero égal à la hauteur
  d'écran sur 8 formats, 60 chargements sans autre erreur que le 404 voulu, scénario 1 rejoué avec succès,
  TypeScript et ESLint des pages publiques sans erreur. Le contraste et les scénarios 2 et 3 n'ont pas été rejoués.
- Captures à jour : `pages/`, `scenario-01/`, `hero/`. `avant-apres/`, `scenario-02/` et `scenario-03/`
  montrent la version précédente des pages publiques.

## Dernières retouches du hero
- Titre, texte et boutons empilés et centrés ; espace sous le menu réduit.
- Téléphones agrandis puis ramenés à une taille intermédiaire, bas toujours hors de l'écran.
- Lueur orange retirée des boutons principaux. Notification flottante affichée à partir de 1024 px.
- Vérifié : hero à la hauteur de l'écran et téléphones coupés sur 10 formats, 235 sections alignées,
  60 chargements sans autre erreur que le 404 voulu. Contraste et scénarios non rejoués depuis.

## Images de fond (fournies par l'utilisateur)
Dans `admin/public/images/`, en WebP : `hero` (tous les heros), `chiffres`, `appel` (appel à l'action),
`salons-pro`, `footer`, et `salon` (photo de la carte « Local par construction »). Les ronds tamponnés de
l'appel à l'action ont été retirés pour ne pas couvrir la photo. 1422 lignes de texte mesurées sur les
pixels réels des photos (5 largeurs) : aucune sous le seuil AA au 5e centile. Hero sur 10 formats et
60 chargements revérifiés. Captures : `fonds/`.

## 8. Ce qui reste
- Console non testée avec le vrai Firebase ; routes API non exercées (leur code n'a pas changé).
- Non testés : Safari, Firefox, appareils réels, lecteur d'écran, performances (Lighthouse).
- Sur téléphone, les tableaux affichés en fiches perdent leur structure de tableau pour les lecteurs d'écran.
- Corrigé ensuite : Entreprise Pro est illimité. L'accueil, Chaînes, Tarifs et la réponse de la FAQ
  sur les prix (reprise par `llms.txt`) ne limitent plus les chaînes à 5 salons ; la limite ne vaut que
  pour Entreprise Standard. Les montages `avant-apres/` et les captures de scénarios datent d'avant ce
  changement de texte.
- Des liens de la console contiennent un bouton (`<Link><Button>`), à corriger pour l'accessibilité.
- Les 21 signalements ESLint restants existaient avant.
