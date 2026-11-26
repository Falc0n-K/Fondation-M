# CLAUDE.md : Fondation M, plateforme « Les tisseurs de destin »

Ce fichier donne à Claude Code le contexte du projet. Lis-le en entier avant toute tâche.

## Le projet

La Fondation M (fondée par M. Amadou Diaw, Président fondateur du Groupe ISM) met en relation des jeunes et des professionnels engagés pour les aider à s'orienter. Le programme s'appelle **Les tisseurs de destin**. La Fondation est le pivot : elle valide les intervenants, reçoit les demandes des établissements, attribue les intervenants et mesure l'impact.

Sources de vérité, dans cet ordre :
1. `docs/roadmap.md` (plan de développement en lots, décisions en attente)
2. `docs/ecrans.md` et `design/screens/` (102 écrans maquettés, captures JPG)
3. `design/maquettes/*.dc.html` (maquettes HTML, styles dans `design/maquettes/fm.css`)
4. `docs/PRD.pdf` et `docs/note-de-cadrage.pdf`

En cas de conflit entre le PRD et les maquettes, les maquettes sont plus récentes. Signale l'écart au lieu de trancher seul.

## Personas et espaces

| Espace | Persona de référence | Écrans (préfixe des captures) |
| --- | --- | --- |
| Fondation (admin, coordination) | Équipe Fondation | `fondation__` |
| Université | Référent·e université | `universite__` |
| Intervenant (« tisseur ») | Baïla Diallo, juriste en droit social | `intervenant__` |
| École | Mme Lemare, référente orientation, Lycée Les Manguiers, Dakar | `ecole__` |
| Étudiant (mobile, sans compte) | Élève ou étudiant qui scanne un QR code | `etudiant__` |
| Inscription et onboarding | Tous | `onboarding__` |
| Bailleurs (bêta) | Financeur | `beta__` |
| Entreprises (bêta) | Entreprise qui propose des collaborateurs | `entreprise__` |
| Site vitrine | Public | `site__` |

## Ton et rédaction (obligatoire)

- Français naturel et humain. Pas de tirets longs ni moyens (— –), pas de formules creuses, pas d'emojis.
- Ton chaleureux et émotionnel, fidèle à « tisseurs de destin » : on remercie, on montre l'impact sur les jeunes. Exemples tirés des maquettes : « Bonjour Madame Lemare, merci d'ouvrir des portes à vos élèves », « Bienvenue Monsieur Diallo, merci pour votre engagement au quotidien ».
- Boutons : verbe d'action précis (« Demander une session », « Enregistrer des élèves »), jamais « OK » ou « Valider » seul.
- Reprendre les textes des maquettes tels quels quand ils existent.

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

Organisation du code :
- `app/astre.css` : styles repris tels quels des maquettes (classes `m-*` pour les espaces connectés, `a-*` pour connexion et inscription, `ea-*` pour l'accueil école). Réutiliser ces classes pour rester fidèle aux maquettes ; ajouter les styles d'un nouvel écran en les reprenant de son fichier `.dc.html`.
- `app/globals.css` : tokens Astre exposés à Tailwind (`bg-terracotta`, `text-indigo-nuit`, `font-display`…).
- `lib/data.ts` : seul point d'accès aux données. Il lit `lib/demo/donnees.ts` (personas, intervenants) et `lib/demo/ecrans/<espace>/<Ecran>.ts` (listes de chaque écran, via `getEcran("Ecran")`). Avec Supabase, seules ces fonctions changeront.
- `lib/navigation.ts` : menus des six espaces connectés.
- `components/` : `AppShell` et `EspaceLayout` (coque des espaces), `Sidebar`, `Icon`, `EcranAVenir` (Aide, Paramètres), `site.tsx` (en-tête et pied du site, desktop et mobile), `vivant.tsx` (petites interactions des maquettes : onglets, filtres, notes, dépôt de photo, bannière cookies).
- Routes : les 102 écrans sont développés. Espaces connectés sous `app/(espaces)/` (`/fondation`, `/universite`, `/intervenant`, `/ecole`, `/bailleur`, `/entreprise`), étudiant mobile sous `/etudiant`, inscription et activation sous `/inscription`, `/activer`, `/invitation`, site vitrine sous `app/(site)/`. Chaque page indique sa capture de référence en commentaire.
- Site vitrine : les pages qui ont une maquette mobile affichent sa version courte sous 600 px (classes `s-vue-desk` et `s-vue-mob`).

Rôles à prévoir : `fondation_admin`, `fondation_coordination`, `fondation_intervenants`, `fondation_impact`, `universite`, `ecole`, `intervenant`, `bailleur` (bêta), `entreprise` (bêta). L'étudiant n'a pas de compte (accès par lien ou QR code de session).

Commandes : `npm install`, `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`.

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

## Conventions de travail

- Toujours comparer l'écran développé avec sa capture dans `design/screens/` avant de le déclarer fini.
- Données de démo : reprendre les personas et chiffres des maquettes.
- Mettre à jour `docs/roadmap.md` après chaque étape majeure (cocher ce qui est fait).
- Commits courts en français. Branches et merges selon `BRANCHING.md` (même modèle que senemap) : `feature/*` vers `develop` par PR, `release/*` et `hotfix/*` vers `main`, jamais de push direct sur `main` ou `develop`. La CI (typecheck, lint, build, audit, secrets) doit être verte.
