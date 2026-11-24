# Stratégie de branches : Fondation M

Même modèle que senemap.

## Architecture des branches

```
main                    ← Production stable (Vercel production)
  │
  develop               ← Intégration (Vercel préproduction)
    │
    ├─ feature/lot-1-socle          ← Comptes, rôles, invitations, écrans en démo
    ├─ feature/lot-2-annuaire       ← Profils intervenants, recherche, carte
    ├─ feature/lot-3-eleves         ← Élèves, import CSV, convocations
    ├─ feature/lot-4-jour-j         ← Émargement, évaluation, annulation
    ├─ feature/lot-5-supervision    ← Agenda global, alertes, notifications
    ├─ feature/lot-6-impact         ← Indicateurs, suivi, partage
    ├─ feature/lot-7-beta           ← Bailleurs, rapports, entreprises
    │
    release/*           ← Stabilisation avant production
    hotfix/*            ← Corrections urgentes en production
```

Une branche `feature/*` par lot de `docs/roadmap.md`, ou par fonctionnalité plus fine à l'intérieur d'un lot (`feature/lot-2-carte`, par exemple).

## Workflow obligatoire

```
feature/* ──► develop ──► release/* ──► main
                                         │
hotfix/*  ──────────────────────────────►─┤
          ──► develop                     │
```

### Règles

1. **Jamais de push direct sur `main` ou `develop`.**
2. Toute modification passe par une branche `feature/*`, `release/*` ou `hotfix/*`.
3. Tout arrive dans `main` et `develop` par **pull request**, avec la CI au vert.
4. Merge dans `main` uniquement depuis `release/*` ou `hotfix/*`.
5. Une PR vers `main` se merge avec **« Create a merge commit »**, jamais « Squash » ni « Rebase ».

### Ce que GitHub impose, et ce qu'il n'impose pas

Comme pour senemap, le dépôt est privé sur un compte gratuit : les règles de protection de branches ne sont pas disponibles. C'est une discipline, pas une barrière. Le jour où une formule le permet : `Settings` → `Rules` → `Rulesets`, cocher *Require a pull request before merging*, *Require status checks to pass* (`Typage, lint et build`, `Dependency audit`, `Detect leaked secrets`), *Restrict deletions* et *Block force pushes*, mais **jamais** *Require linear history*.

### Comment merger

- `feature/*` vers `develop` : « Squash and merge » est acceptable, ou « Create a merge commit ».
- Vers `main` : toujours « Create a merge commit ». Un squash donne au commit une empreinte neuve : `main` et `develop` ne partagent plus leurs commits, et `git branch --merged` ne dit plus la vérité.

## CI-CD

| Workflow | Déclencheur | Ce qu'il vérifie |
| --- | --- | --- |
| `.github/workflows/ci.yml` | PR et push vers `main` et `develop`, chaque lundi | Typage TypeScript, ESLint, build Next.js, audit npm (production bloquant, outillage informatif) |
| `.github/workflows/secret-scanning.yml` | PR et push vers `main` et `develop` | Secrets dans tout l'historique (gitleaks, binaire vérifié par SHA-256) |
| `.github/dependabot.yml` | Chaque semaine | Mises à jour npm et GitHub Actions, PR vers `develop` |

Le déploiement est assuré par Vercel (`vercel.json`) :

| Branche | Environnement Vercel |
| --- | --- |
| `main` | Production |
| `develop` | Préproduction |
| `feature/*`, `release/*` | Aperçu automatique à chaque push |

`vercel.json` pose aussi les en-têtes de sécurité (CSP, HSTS, X-Frame-Options, Permissions-Policy avec la caméra autorisée pour le futur scan des QR codes).

## Release process

Deux pull requests : la branche de release vers `main`, puis `main` vers `develop`.

```bash
# 1. Créer la branche de release depuis develop
git checkout develop
git pull origin develop
git checkout -b release/v0.1.0

# 2. Stabiliser (corrections seulement), monter la version dans package.json,
#    écrire l'entrée du CHANGELOG
git push -u origin release/v0.1.0
```

3. Ouvrir la PR `release/v0.1.0` → `main`. Merger avec « Create a merge commit ».
4. Publier la release sur GitHub pour créer le tag `v0.1.0` (pré-version tant qu'on est en pilote).
5. Ouvrir la PR `main` → `develop`, intitulée « Backport de la release v0.1.0 », mergée avec « Create a merge commit ». C'est bien `main` vers `develop`, pas la branche de release : sinon les deux branches gardent un commit d'écart permanent.
6. Supprimer la branche de release.

## Hotfix process

```bash
git fetch origin main
git checkout -b hotfix/correction-urgente origin/main
# correction, version corrective, entrée du CHANGELOG
git push -u origin hotfix/correction-urgente
```

PR `hotfix/*` → `main` (merge commit), publication du tag, puis PR `main` → `develop` « Backport du hotfix ». Le backport n'est pas facultatif : sans lui, la correction disparaît à la release suivante.
