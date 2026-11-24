# Changelog

Les versions suivent le modèle de `BRANCHING.md` : chaque release passe de `develop` à `main` par une branche `release/*`.

## [Non publié]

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
