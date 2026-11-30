# Changelog

Les versions suivent le modèle de `BRANCHING.md` : chaque release passe de `develop` à `main` par une branche `release/*`.

## [Non publié]

## [0.5.1] - 2026-11-30

### Modifié
- Accueil : la section « Pourquoi nous existons » montre une photo de jeunes à Saint-Louis à la place du motif de fils tissés.

## [0.5.0] - 2026-11-30

Refonte selon le brief du programme « Les tisseurs de destins ».

### Ajouté
- Logo officiel de la Fondation M sur la plateforme, le site, la connexion et l'inscription ; nouvelle icône de l'application.
- Filtres harmonisés : une barre unique (recherche, menus, export) et des en-têtes de tableau triables et filtrables (demandes, établissements, utilisateurs).
- Cartes et lignes de tableau cliquables en entier ; survols animés sur les boutons et les cartes.

### Modifié
- Nom du programme au pluriel partout ; textes du site recentrés sur le brief et l'ambition du Président.
- Sections du site moins hautes, tenant chacune dans l'écran ; connexion, inscription et onboarding tenus dans la hauteur de l'écran.
- Plus aucun bouton en texte souligné.
- Même système de filtres pour les tisseurs et les établissements du Réseau ; alertes filtrées par leurs cartes.
- Onglets : l'onglet actif est bien visible, Partenaires compris.
- Réglages : préférences personnelles et paramètres de la plateforme sur un seul écran (`/fondation/parametres`).

## [0.4.0] - 2026-11-30

Retours de Falcon après lecture de la plateforme, avec la note de cadrage, et refonte épurée de l'interface (les maquettes deviennent une référence).

### Ajouté
- Espace Établissement unique (`/etablissement`) pour les universités, collèges et lycées, incarné par Mme Claire Lemare (Groupe ISM) ; fonctions adaptées au type ; sélecteur de démonstration ; `/universite` et `/ecole` redirigent.
- Assistant en chatbot : panneau de conversation (Ctrl K) dans tous les espaces, réponses calculées avec liens vers les pages.
- Notifications en panneau sous la cloche.
- Espace mécène de M. Amadou Diaw, sorti de la bêta (sur invitation) : jeunes touchés, fréquence, part de filles, tranches d'âge, soutien par programme, fiches de terrain, visites.
- Profil agrégé des présents (filles, tranches d'âge), jamais nominatif.
- Rapports d'impact par destinataire, calculés sur ses seuls programmes.

### Modifié
- Cartes des tableaux de bord cliquables ; accueils sur une même structure (chiffres clés, à faire, côté humain).
- Refonte des autres écrans : dépôt de fichier en français, listes et alertes allégées, un seul bouton principal, notifications cliquables, mentions « bêta » retirées côté partenaires.
- Libellés : référent d'établissement, collèges et lycées.

## [0.3.0] - 2026-11-30

Optimisation du site public, avec la même méthode que la plateforme : source unique, chiffres calculés, contrôles automatiques.

### Ajouté
- Une page par récit (`/recits/[slug]`) depuis une source unique, image de partage par récit, filtre gardé dans l'adresse ; `/recits/article` redirige.
- Formulaire de contact vérifié (champs obligatoires, focus sur l'erreur, profil choisi par le lien).
- Données structurées schema.org (organisation, site, récit, FAQ, fil d'Ariane), plan du site généré, favicon et icône d'écran d'accueil.
- 13 parcours Playwright du site, dont un contrôle axe-core sans violation WCAG A et AA.

### Modifié
- Structure commune du site : un en-tête, un `<main>`, un seul pied de page, lien « Aller au contenu » ; sections qui grandissent avec leur contenu.
- Chiffres de l'accueil, de Soutenir et des récits calculés par le moteur.
- Emplacements de photo vides remplacés (initiales de l'équipe, coordonnées, aperçu de l'espace partenaire).
- Le site public ne charge plus l'état de démo des espaces ; photos en AVIF.
- Menu mobile : connexion et soutien ajoutés.
- Textes alignés sur la décision 2 (collèges et lycées dans le pilote).

## [0.2.0] - 2026-11-29

Audit du 26 novembre et lots A à D : la démo devient cohérente de bout en bout, chaque décision se répercute dans tous les espaces.

### Ajouté
- Source unique des données (`lib/demo/monde.ts`), moteur de calculs (`lib/moteur.ts`) et état de démo dans le navigateur avec décisions motivées et annulables pendant 5 secondes.
- Routes par identifiant pour les demandes, tisseurs, établissements et sessions ; filtres dans l'URL ; agenda jour, semaine et mois avec cartes détaillées.
- Rôles Fondation et matrice de droits, menu Fondation en 7 entrées, 8 statuts de demande unifiés.
- Inscription université avec preuve du rôle, activation école, invitations (bailleurs sur invitation uniquement), candidature tisseur.
- Fil de messages relayé par la Fondation, exports CSV et PDF, modèles de messages, aide et paramètres par espace.
- Mobile : barre du bas et tiroir « Plus », barres d'action fixes, cibles de 44 px ; tablette : rail d'icônes.
- Documents de conformité en projet (lettre aux parents, charte du tisseur, convention Fondation et école, dossier CDP, registre) et pages imprimables sous `/documents`.
- Contrôles : `check:contenu`, `check:contraste`, tests de cohérence (`npm test`) et 66 parcours Playwright.

### Modifié
- Site vitrine : un seul h1 par page, photos en `next/image` avec la signature Falcon intacte, images de partage par page, pas de réseaux sociaux.
- Bêta : accueil entreprise et rapports du bailleur calculés depuis l'état.

### En attente
- Informations légales réelles (« À compléter par la Fondation »), validation juridique et CDP, Supabase.

## [0.1.0] - 2026-11-23

Première version : prototype complet en données de démonstration, sans base de données.

### Ajouté
- Application Next.js (App Router, TypeScript, Tailwind CSS 4) et design system Astre.
- Les 102 écrans maquettés, en données de démonstration : espaces Fondation, université, intervenant, école, bailleur et entreprise, parcours étudiant mobile, inscription et activation, site vitrine (desktop et mobile).
- Données de démo par écran dans `lib/demo/ecrans/`, lues uniquement via `lib/data.ts`.
- CI-CD sur le modèle de senemap : typage, lint, build, audit des dépendances, détection de secrets, Dependabot, déploiement Vercel avec en-têtes de sécurité.

### Décisions appliquées
- Sessions pour tout le monde : les établissements demandent, la Fondation valide. L'espace école ne réserve plus directement.
- Universités et écoles dans le pilote.
- Élèves mineurs : l'école est l'intermédiaire, données minimales, aucun téléphone, émargement par l'école, conservation courte.
