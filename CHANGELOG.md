# Changelog

Les versions suivent le modèle de `BRANCHING.md` : chaque release passe de `develop` à `main` par une branche `release/*`.

## [Non publié]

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
