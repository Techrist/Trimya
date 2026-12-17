# Blog Trimya : guide de publication et file d'attente

Un article est publié tous les 3 jours par une tâche planifiée (« blog-trimya-publication »). Ce fichier est la source de vérité : file d'attente, règles de rédaction et procédure.

## Procédure (une exécution = au plus un article)

1. `git pull --ff-only origin main` dans `D:\Trimya`.
2. Lire `admin/src/lib/blog.ts` : date `published` du premier article de `BLOG_POSTS`. Si elle date de moins de 3 jours (heure du Cameroun), ne rien faire et s'arrêter.
3. Prendre dans la file ci-dessous le premier article au statut `à faire`. S'il n'y en a plus, s'arrêter.
4. Lire `admin/AGENTS.md` (Next.js non standard), puis le modèle `admin/src/views/blog/articles/walk-in-loyalty.ts` et `admin/src/views/blog/article-kit.tsx`.
5. Créer :
   - `admin/src/views/blog/articles/<slug>.ts` : contenu FR + EN (type `ArticleContent`), export `Record<Locale, ArticleContent>` ;
   - deux pages `page.tsx` calquées sur celles de `walk-in-loyalty` (FR sous `app/(fr)/blog/<slug-fr>/`, EN sous `app/(en)/en/blog/<slug-en>/`) ;
   - une clé de route dans `i18n/routes.ts`, un bloc dans `i18n/metadata.ts`, une ligne dans `app/sitemap.ts` (SETTINGS), une entrée EN et FR dans `app/llms.txt/route.ts`, et une entrée en tête de `BLOG_POSTS` dans `lib/blog.ts` (cover : une image existante de `admin/public/images/`, `published` = date et heure du jour, fuseau +01:00).
   Les fichiers utilisent CRLF : modifier via un script node qui normalise `\r\n`.
6. `cd admin && npx tsc --noEmit -p . && npx next build`. En cas d'échec non corrigeable en quelques essais : ne rien commiter, `git checkout .`, supprimer les nouveaux fichiers, s'arrêter.
7. Passer l'article à `publié` dans la file ci-dessous, puis commiter (`git -c user.name=Techrist -c user.email=tenimkoc@gmail.com`, message `feat(site): article « … »`, trailer `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`) et `git push origin main`. Ne rien déployer ailleurs (Vercel déploie sur push). Ne pas commiter `screenshots/` ni les vidéos.

## Règles de rédaction

- Public international : exemples dans plusieurs pays et devises, pas seulement le Cameroun/FCFA. Prix Trimya : toujours en FCFA avec équivalent approximatif en euros (10 000 FCFA ≈ 15 €).
- Ne mentionner que des fonctions réelles de Trimya : QR client valable 60 s, seuil de récompense de 1 à 20 coupes (défaut 4 payées + 5ᵉ offerte), VIP, abonnement illimité 30 jours, réservation en ligne (Pro), file d'attente et « Je suis en route » (Standard), messages (Standard), carte des salons, app client gratuite sans téléchargement (navigateur, installable), données hébergées en Europe. Plans : Découverte gratuit (≤ 50 clients, 1 coiffeur), Standard 10 000 FCFA/mois, Pro 15 000, Entreprise Standard 25 000 (≤ 5 salons), Entreprise Pro 40 000. Essai Pro 14 jours.
- Ne reprendre aucune statistique d'éditeur non vérifiée. Pas de chiffres inventés, pas de promesses de résultat.
- Aucune comparaison nominative dénigrante des concurrents.
- FR et EN écrits séparément (pas de traduction mot à mot), 900 à 1 400 mots chacun, 1 mot-clé principal par langue dans le titre, l'intro et un H2.
- Titre ≤ 65 caractères, extrait ≤ 160 caractères.
- Maillage : au moins un lien vers /salons ou /tarifs via le CTA, et mention d'un article voisin si pertinent.
- Ton : tutoiement en FR, clair, concret, sans jargon.

## File d'attente

| # | Statut | Slug FR | Slug EN | Mot-clé FR | Mot-clé EN | Angle |
|---|--------|---------|---------|-----------|-----------|-------|
| 2 | publié | programme-fidelite-salon-coiffure-sans-rendez-vous | barbershop-loyalty-program-walk-ins-no-appointments | programme de fidélité salon sans rendez-vous | barbershop loyalty program walk-in | Salons en passage libre |
| 1 | à faire | carte-fidelite-papier-ou-digitale-coiffeur | digital-vs-paper-loyalty-card-barbershop | carte de fidélité coiffeur digitale | digital vs paper punch card barbershop | Papier (perte, fraude, pas de données) vs QR sur téléphone (60 s, scan par le salon). Tableau comparatif honnête, quand le papier reste suffisant. |
| 5 | à faire | logiciel-salon-de-coiffure-gratuit | free-barbershop-software | logiciel salon de coiffure gratuit | free barbershop management software | Essai gratuit vs vrai plan gratuit ; ce que contient Découverte (≤ 50 clients, 1 coiffeur, sans limite de durée) ; limites assumées ; quand passer au payant. |
| 8 | à faire | application-fidelite-coiffeur-afrique | loyalty-app-barbershops-africa | application fidélité coiffeur Afrique | barbershop software Africa | Réalités du terrain (espèces, Mobile Money, connexion instable, WhatsApp), pays cités : Cameroun, Nigeria, Ghana, Côte d'Ivoire, Sénégal, Kenya. |
| 3 | à faire | idees-programme-fidelite-coiffeur | barbershop-loyalty-program-ideas | idées programme fidélité coiffeur | barbershop loyalty program ideas | 7 structures de récompense chiffrées (seuil 4+1, VIP, abonnement 30 jours, parrainage…) avec calcul du coût pour le salon. |
| 4 | à faire | reduire-rendez-vous-manques-salon-coiffure | reduce-no-shows-barbershop-without-deposit | réduire les absences salon de coiffure | reduce no-shows barbershop | Sans acompte : rappels, « Je suis en route », file d'attente, messages ; politique d'annulation claire. |
| 6 | à faire | abonnement-coupes-illimitees-barbier-prix | barbershop-membership-pricing | abonnement coiffeur coupes illimitées | barbershop membership pricing | Comment fixer le prix d'un abonnement illimité 30 jours ; calcul de rentabilité en plusieurs devises. |
| 7 | à faire | attirer-clients-salon-google-maps-qr-code | get-more-barbershop-clients-google-business-profile | attirer des clients salon de coiffure | barbershop marketing ideas | Fiche Google Business Profile + affiche QR + carte des salons Trimya ; avis. |
