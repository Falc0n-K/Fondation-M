# Continuer le développement avec Claude Code

## 1. Préparer la machine (une fois)

- Node.js 20 ou plus récent : `node -v`
- Git et un accès au dépôt `Falc0n-K/Fondation-M`
- Claude Code : `npm install -g @anthropic-ai/claude-code`

## 2. Récupérer le projet

```bash
git clone https://github.com/Falc0n-K/Fondation-M.git
cd Fondation-M
git checkout lot-1-socle
npm install
npm run dev
```

Ouvrir http://localhost:3000. La connexion mène aux espaces Fondation et École en mode démonstration.

## 3. Lancer Claude Code

```bash
claude
```

Claude Code lit `CLAUDE.md` tout seul. Deux commandes sont fournies dans `.claude/commands/` :

- `/porter-ecran Demandes` : porte un seul écran de la maquette vers l'application.
- `/porter-espace fondation` : porte tous les écrans restants d'un espace.

## 4. Premier message à envoyer

> Lis CLAUDE.md, docs/roadmap.md et docs/ecrans.md. Vérifie d'abord que le projet compile : lance `npm run typecheck` et `npm run build`, corrige toutes les erreurs, puis compare les pages /connexion, /fondation et /ecole à leurs captures dans design/screens/ (onboarding__Connexion, fondation__Minimal, ecole__EcoleAccueil) en faisant des captures à 1440 px. Corrige les écarts. Ensuite, lance /porter-espace fondation. Travaille sur la branche lot-1-socle, commit après chaque écran, et ne branche aucune base de données : on reste en données de démo.

## 5. Ordre conseillé pour la suite

| Étape | Message |
| --- | --- |
| 1 | Premier message ci-dessus (vérification puis espace Fondation) |
| 2 | `/porter-espace ecole` |
| 3 | `/porter-espace universite` |
| 4 | `/porter-espace intervenant` |
| 5 | `/porter-espace etudiant` (mobile, 390 px) |
| 6 | `/porter-espace onboarding` |
| 7 | `/porter-espace site` |
| 8 | `/porter-espace beta` puis `/porter-espace entreprise` |
| 9 | « Ouvre une pull request de lot-1-socle vers main avec le résumé des écrans portés. » |

## 6. Déployer sur Vercel

1. Sur vercel.com, Add New, Project, importer `Falc0n-K/Fondation-M`.
2. Laisser les réglages détectés (Next.js), cliquer Deploy.
3. Chaque push sur une branche donne une adresse de prévisualisation, `main` devient la production.

## 7. Quand Supabase sera validé

> Supabase est validé. Propose le schéma de données du lot 1 (utilisateurs, rôles, établissements, intervenants, invitations) avec les règles RLS par rôle, sous forme de migrations SQL. Attends ma validation avant de créer le projet ou de modifier lib/data.ts.

## Règles à rappeler si besoin

- Ton humain « tisseurs de destin », pas de tirets longs, textes repris des maquettes.
- Photos de Falcon Creative : ne jamais masquer ni recadrer la signature.
- Ne pas trancher seul les décisions en attente listées dans CLAUDE.md.
