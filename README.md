# Fondation M · Les tisseurs de destin

Plateforme qui relie des jeunes à des professionnels engagés pour les aider à choisir leur voie. Initiative de la Fondation M.

## Contenu du dépôt

```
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

## Démarrer le développement avec Claude Code

```bash
git clone https://github.com/Falc0n-K/Fondation-M.git
cd Fondation-M
claude
```

Premier message suggéré : « Lis CLAUDE.md et docs/roadmap.md, propose la structure Next.js + Supabase du lot 1 (Socle) et attends ma validation avant d'installer quoi que ce soit. »

## Crédits

Conception UX/UI et photographies : Falcon Creative (C.M. Falilou Ndiaye), Dakar.
