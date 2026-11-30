# CLAUDE.md : Fondation M, plateforme « Les tisseurs de destins »

Ce fichier donne à Claude Code le contexte du projet. Lis-le en entier avant toute tâche.

## Le projet

La Fondation M (fondée par M. Amadou Diaw, Président fondateur du Groupe ISM) met en relation des jeunes et des professionnels engagés pour les aider à s'orienter. Le programme s'appelle **Les tisseurs de destins**. La Fondation est le pivot : elle valide les intervenants, reçoit les demandes des établissements, attribue les intervenants et mesure l'impact.

Sources de vérité, dans cet ordre :
1. `docs/roadmap.md` (plan de développement en lots, décisions en attente)
2. `docs/ecrans.md` et `design/screens/` (102 écrans maquettés, captures JPG)
3. `design/maquettes/*.dc.html` (maquettes HTML, styles dans `design/maquettes/fm.css`)
4. `docs/PRD.pdf` et `docs/note-de-cadrage.pdf`

En cas de conflit entre le PRD et les maquettes, les maquettes sont plus récentes. Signale l'écart au lieu de trancher seul.

Depuis le 30 novembre (Falcon) : les maquettes servent de **référence**, pas de contrainte. Une refonte de l'interface est permise quand elle rend le design plus clair et plus épuré, en gardant le design system Astre, les photos et le ton « tisseurs de destins ». Noter chaque écart notable dans `docs/roadmap.md`.

## Personas et espaces

| Espace | Persona de référence | Écrans (préfixe des captures) |
| --- | --- | --- |
| Fondation (admin, coordination) | Équipe Fondation | `fondation__` |
| Établissement (universités, collèges, lycées : un seul persona) | Mme Claire Lemare, directrice des relations extérieures et internationales, Groupe ISM (sélecteur de démo : UGB, Moussa Sarr ; lycée Les Manguiers, Mme Sow) | `universite__` et `ecole__` |
| Intervenant (« tisseur ») | Baïla Diallo, juriste en droit social | `intervenant__` |
| Étudiant (mobile, sans compte) | Élève ou étudiant qui scanne un QR code | `etudiant__` |
| Inscription et onboarding | Tous | `onboarding__` |
| Mécènes et bailleurs (sur invitation) | M. Amadou Diaw, mécène (note de cadrage) ; Fonds Teranga | `beta__` |
| Entreprises (bêta) | Entreprise qui propose des collaborateurs | `entreprise__` |
| Site vitrine | Public | `site__` |

## Ton et rédaction (obligatoire)

- Français naturel et humain. Pas de tirets longs ni moyens (— –), pas de formules creuses, pas d'emojis.
- Ton chaleureux et émotionnel, fidèle à « tisseurs de destins » : on remercie, on montre l'impact sur les jeunes. Exemples tirés des maquettes : « Bonjour Madame Lemare, merci d'ouvrir des portes à vos élèves », « Bienvenue Monsieur Diallo, merci pour votre engagement au quotidien ».
- Boutons : verbe d'action précis (« Demander une session », « Enregistrer des élèves »), jamais « OK » ou « Valider » seul.
- Partir des textes des maquettes quand ils existent ; les reformuler si c'est plus clair ou plus juste.

## Design system « Astre »

Tokens complets : `design/maquettes/ds/astre/tokens.json`. Résumé :

- Couleurs : terracotta `#c9400c` (primaire, boutons, sidebar), terracotta foncé `#a93409` (survol), indigo nuit `#23003f` (texte, surfaces sombres), prune grisée `#5b4a73` (texte secondaire), jaune pâle `#fffdb4` (texte sur sombre, accents), lilas `#bcacce`, lilas clair `#ece6f3`, fond `#f7f5f2` (app) et `#f8f4ec` (beige clair), bordure `#e4dccb`.
- Typo : Schibsted Grotesk 800 pour les titres, Hanken Grotesk pour le texte (Google Fonts), repli `sans-serif`.
- Espacements 4, 8, 12, 16, 24, 32, 48, 64. Rayons 10, 16, 24, pilule.
- Ombres : `0 1px 2px rgba(35,0,63,.06), 0 4px 16px rgba(35,0,63,.06)` ; flottante `0 8px 32px rgba(35,0,63,.18)`.
- Layout connecté : sidebar terracotta 240 px fixe, contenu sur fond clair, barre du haut avec assistant (Ctrl K) et cloche de notifications. Desktop conçu en 1440 px de large, mobile en 390 px.
- Contraste AA minimum, focus visible (3 px indigo, jaune sur fond sombre).

## Photos

Les photos de `design/assets/` appartiennent à Falcon (Falcon Creative) et portent sa signature : ne pas la retirer ni recadrer pour la masquer. Les intervenants (`design/assets/intervenants/`) : Mame Diarra Fall (sage-femme), Baïla Diallo (juriste), Rokhaya Gueye (DRH), Khady Ba (pharmacienne), Ousmane Sy (pharmacien), Ibrahima Ndoye (développeur), Omar Fall (photographe). Ce sont des profils d'exemple pour le prototype.

## Stack technique

Décidé le 23 novembre 2026 : **Next.js (App Router, TypeScript) + Tailwind CSS 4, déployé sur Vercel**. Supabase est pressenti pour la base, l'authentification et le stockage, mais **en attente de validation** : ne rien installer côté base sans accord.

Organisation du code (mise à jour du 30 novembre 2026) :
- **Données** : `lib/demo/monde.ts` est la source unique des données fictives (établissements, référents, équipe, tisseurs, demandes, sessions, avis, alertes, notifications, messages, élèves, bailleurs, rapports, modèles de messages). Jour de la démo : jeudi 26 novembre 2026 (`lib/dates.ts`, `MAINTENANT`).
- **Calculs** : `lib/moteur.ts` contient toutes les règles et tous les calculs (compteurs, taux, indicateurs, candidats pour une demande, fils de messages, preuve du rôle). Aucun chiffre ne doit être saisi à la main dans un écran s'il peut être calculé.
- **Décisions** : `lib/demo/actions.ts` est le réducteur de toutes les actions (prendre en charge, proposer, décliner, valider, inviter, émarger...). `lib/demo/etat.tsx` garde l'état dans le navigateur (sauvegarde locale) et fournit `useMonde()`, `useDecider()` (décision + message de succès annulable 5 s) et `useDispatch()`. Supabase remplacera ces deux fichiers avec la même forme d'actions.
- **Accès serveur** : `lib/data.ts` expose le monde initial aux pages serveur ; `getEcran()` ne sert plus qu'à des textes de maquette (site public, FAQ, listes d'options).
- **Statuts et rôles** : `lib/statuts.ts` (8 statuts de demande, propriétaire, délai, couleur, action ; composant `StatutDemande`), `lib/roles.ts` (rôles Fondation validés et matrice de droits), `lib/navigation.ts` (menus, onglets, compteurs calculés), `lib/flags.ts` (bêta masquée en production).
- **Refonte du 30 novembre** : `components/logo.tsx` (logo officiel), `components/filtres.tsx` (barre de filtres, menus, en-têtes triables et filtrables, tri dans l'URL), `app/styles/refonte.css` (boutons sans soulignement, survols, cartes cliquables `carte-cliquable` + `lien-carte`, onglets). Pas de bouton en texte souligné ; toute carte qui mène quelque part est cliquable en entier.
- **Composants** : `components/demo.tsx` (visages, `Dialogue` qui garde le focus, `DecisionMotivee`, `BoutonGarde`, `ContactFondation`, `DerriereCeChiffre`), `components/etats.tsx` (états vides, erreurs, squelettes), `components/app-shell.tsx`, `sidebar.tsx` (rail d'icônes sur tablette) et `barre-bas.tsx` (barre du bas sous 768 px), puis un dossier par espace (`components/fondation`, `etablissement`, `intervenant`, `etudiant`, `beta` pour le mécène et l'entreprise, `inscription`, `site`, `assistant`). `components/champ-fichier.tsx` pour tout dépôt de fichier.
- **Styles** : `app/astre.css` (maquettes, ne pas modifier), `app/astre-plus.css` (compléments des lots A à D) et `app/styles/*.css` par chantier, importés dans `app/globals.css` (`qualite.css` en dernier).
- **Routes** : espaces connectés sous `app/(espaces)/`, routes par identifiant (`/fondation/demandes/[id]`, `/fondation/intervenants/[id]`, `/fondation/etablissements/[id]`, `/etablissement/demandes/[id]`) ; `/universite/*` et `/ecole/*` redirigent vers `/etablissement/*`, étudiant mobile sous `/etudiant`, inscription et activation sous `/inscription`, `/activer`, `/invitation`, documents imprimables sous `/documents`, site vitrine sous `app/(site)/` (en-tête, `<main>` et pied communs dans son layout, un seul h1 par page, récits sous `/recits/[slug]`). Chaque page indique sa capture de référence en commentaire.
- **Espace Établissement** : `lib/demo/etablissement.tsx` (établissement représenté, sélecteur de démo, `useEtablissement()`), `components/etablissement/` (demandes, sessions et jour J, catalogue, élèves, `SelonType` et `Reserve` pour les fonctions propres aux collèges et lycées ou au supérieur). Menu filtré par `pour: "scolaire" | "superieur"` dans `lib/navigation.ts`.
- **Assistant et notifications** : `components/assistant/` (chatbot en panneau, Ctrl K, réponses calculées dans `reponses.tsx`, pas de modèle de langage), `components/notifications-panneau.tsx` (panneau sous la cloche). Les cartes des tableaux de bord sont des liens (`carte-lien`).
- **Site public** : `lib/site/recits.ts` (récits, source unique), `lib/site/url.ts` (adresse publique), `components/site/` (cartes de récit, filtre, formulaire de contact, données structurées JSON-LD, blocs). Le site ne charge pas l'état de démo : `components/fournisseurs-demo.tsx` est posé dans les layouts des espaces, de l'inscription, de l'activation, de l'étudiant et des documents.
- **Conformité** : projets de documents dans `docs/conformite/` (à valider par un juriste ou la CDP), contenu des pages imprimables dans `lib/documents.ts`.

Rôles : `fondation_admin` (Direction et administration), `fondation_coordination` (Coordination des sessions), `fondation_intervenants` (Réseau des tisseurs), `fondation_impact` (Impact et partenariats), validés le 27 novembre 2026 avec leur matrice de droits (`lib/roles.ts`) ; puis `etablissement` (universités, collèges et lycées, un seul persona depuis le 30 novembre), `intervenant`, `bailleur` (sur invitation uniquement, sorti de la bêta le 30 novembre), `entreprise` (bêta). L'étudiant n'a pas de compte (accès par lien ou QR code de session).

Commandes : `npm install`, `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm run check:contenu` (textes provisoires, « exemple », tirets longs), `npm run check:contraste` (ratios WCAG AA), `npm test` (cohérence des données de démo), `npm run test:parcours` (parcours Playwright, après `npm run build`). Tout doit être vert avant de pousser ; la CI lance les mêmes contrôles.

## Plan de développement (résumé de docs/roadmap.md)

0. Cadrage : trancher les décisions ci-dessous
1. Socle : comptes, rôles, invitations par lien, activation, validation
2. Annuaire et réservation : profils intervenants, créneaux, recherche, carte de proximité
3. Élèves et convocations : ajout manuel, import CSV, assignation, convocation, rappel J-2
4. Jour J : émargement QR, évaluation en deux écrans, annulation avec motif
5. Supervision : agenda global, alertes, réaffectation, notifications
6. Impact et suivi : 12 indicateurs, historique par élève, partage d'impact
7. Bêta : bailleurs, rapports, entreprises, assistant

Commencer chaque lot par le modèle de données et les règles d'accès, puis les écrans dans l'ordre des parcours.

## Décisions (les points ouverts ne se tranchent pas sans Falcon)

1. Tranché : sessions pour tout le monde. La Fondation valide tout et sert de plaque tournante. Elle peut organiser des sessions dans les établissements ; les établissements peuvent demander l'intervenant de leur choix pour leurs sessions, mais la demande passe par la Fondation qui valide ou non. Aucun contact entre établissement et intervenant avant qu'une session soit validée (pas de coordonnées affichées, échanges relayés par la Fondation). L'espace école s'écarte donc des maquettes, qui montrent une réservation directe.
2. Tranché : universités et écoles (collèges et lycées) sont toutes deux dans le pilote.
3. Tranché : élèves mineurs. Décidé : **l'école est l'intermédiaire pour tout ce qui touche aux mineurs, et la plateforme ne garde que le strict nécessaire**.
   - Données d'un élève mineur : prénom, nom, classe, filière visée. Aucun téléphone (ni élève ni parent) : convocations et rappels passent par l'école.
   - Consentement : l'école recueille chaque année l'autorisation écrite des parents (modèle de lettre fourni par la Fondation) et la coche pour chaque élève. Sans autorisation, l'élève participe mais n'est compté que dans l'effectif, sans son nom. Photos et partage : accord séparé, refusé par défaut.
   - Jour J : émargement des mineurs par l'école sur la feuille de présence, pas de QR code à scanner pour signer. Avis anonymes, synthèse affichée à partir de 5 réponses. Pas de relance SMS à 3 mois pour les mineurs.
   - Accès : l'école voit ses élèves nominativement ; l'intervenant voit la classe et l'effectif, jamais les noms ; la Fondation voit des chiffres agrégés (nominatif seulement en cas d'incident). Les phrases « ce que j'ai appris » ne sont jamais reliées au nom d'un élève.
   - Conservation : identité des mineurs jusqu'à la fin de l'année scolaire + 1 an ; émargements nominatifs des mineurs 1 an, puis anonymisés ; étudiants majeurs 3 ans.
   - Protection : charte de l'intervenant (aucun échange de coordonnées, aucun contact hors session), un adulte de l'école présent à chaque session, visios par le lien de l'école. Pas d'extrait de casier judiciaire demandé : les intervenants sont des professionnels qualifiés, validés par la Fondation.
   - À faire valider par un juriste ou la CDP (Commission de protection des données personnelles) : déclaration du traitement (loi 2008-12), convention Fondation et école sur la responsabilité des données, lieu d'hébergement et transferts hors du Sénégal.

4. Tranché le 27 novembre : bailleurs sur invitation uniquement, pas d'inscription libre.
5. Tranché le 27 novembre : preuve du rôle du référent université : adresse e-mail au domaine de l'université, lettre de désignation signée par le recteur, le doyen ou le chef de service (PDF), appel de vérification de la Fondation au standard avant de cocher « rôle du référent vérifié ». Une adresse hors domaine ne bloque pas l'inscription mais la signale pour une vérification renforcée.

## Conventions de travail

- Comparer l'écran développé avec sa capture dans `design/screens/` avant de le déclarer fini : même intention et même contenu utile, la forme peut être simplifiée.
- Données de démo : reprendre les personas et chiffres des maquettes.
- Mettre à jour `docs/roadmap.md` après chaque étape majeure (cocher ce qui est fait).
- Commits courts en français. Branches et merges selon `BRANCHING.md` (même modèle que senemap) : `feature/*` vers `develop` par PR, `release/*` et `hotfix/*` vers `main`, jamais de push direct sur `main` ou `develop`. La CI (typecheck, lint, build, audit, secrets) doit être verte.
