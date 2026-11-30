# Fondation M · Les tisseurs de destins

Plateforme qui relie des jeunes à des professionnels engagés pour les aider à choisir leur voie. Initiative de la Fondation M.

## Contenu du dépôt

```
app/                      application Next.js (routes, styles Astre)
components/               coque des espaces, menu, icônes
lib/                      données (démo pour l'instant), navigation, types
public/images/            photos utilisées par l'application
CLAUDE.md                 contexte pour Claude Code (à lire en premier)
docs/
  roadmap.md              plan de développement, décisions en attente
  ecrans.md               index des 102 écrans par espace
  PRD.pdf                 Product Requirements Document
  note-de-cadrage.pdf     note de cadrage
design/
  maquettes/              maquettes HTML (*.dc.html), fm.css, canvas.json, tokens Astre
  screens/                captures JPG de chaque écran (espace__Ecran.jpg)
  assets/                 photos (© Falcon Creative) et portraits des intervenants
  generators/             scripts Python qui ont généré les maquettes
```

## Voir les maquettes

Ouvrir une capture dans `design/screens/`, ou un fichier `design/maquettes/*.dc.html` dans un navigateur. La maquette interactive complète est aussi publiée sur claude.ai (lien privé de Falcon).

## Lancer l'application

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000 : la page de connexion propose d'entrer dans l'espace Fondation ou École (données de démonstration).

## Démarrer le développement avec Claude Code

```bash
git clone https://github.com/Falc0n-K/Fondation-M.git
cd Fondation-M
claude
```

Le guide complet, avec le premier message à envoyer et les commandes `/porter-ecran` et `/porter-espace`, est dans `docs/continuer-avec-claude-code.md`.

## Branches et déploiement

Modèle `main` (production), `develop` (préproduction), `feature/*`, `release/*`, `hotfix/*`, décrit dans `BRANCHING.md`. La CI tourne sur chaque pull request vers `develop` et `main`.

## Crédits

Conception UX/UI et photographies : Falcon Creative (C.M. Falilou Ndiaye), Dakar.
