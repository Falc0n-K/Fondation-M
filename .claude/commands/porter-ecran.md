---
description: Porter un écran maquetté vers l'application Next.js
argument-hint: <NomDuFichier sans .dc.html, ex. Demandes>
---

Porte l'écran `$ARGUMENTS` de la maquette vers l'application.

1. Lis `design/maquettes/$ARGUMENTS.dc.html` et regarde sa capture dans `design/screens/` (fichier `*__$ARGUMENTS.jpg`). Trouve son espace et son titre dans `docs/ecrans.md`.
2. Repère dans le `<style>` de la maquette les classes qui ne sont pas encore dans `app/astre.css` et ajoute-les à la fin du fichier, sous un commentaire au nom de l'écran. Remplace `"Hanken Grotesk"` par `var(--font-hanken)` et `"Schibsted Grotesk"` par `var(--font-schibsted)`.
3. Crée la route dans `app/(espaces)/<espace>/...` (ou hors espaces pour l'onboarding, l'étudiant et le site). Utilise la route déjà prévue dans `lib/navigation.ts` si elle existe, et retire l'entrée correspondante de `maquettes` une fois l'écran fait.
4. Mets les données de démo dans `lib/demo/donnees.ts` et lis-les uniquement via une fonction de `lib/data.ts`. Aucune donnée en dur dans la page sauf les libellés fixes.
5. Reprends les textes de la maquette tels quels. Remplace les liens `XXX.dc.html` par les routes de l'application. Les interactions (filtres, onglets, tiroir d'édition) passent dans un petit composant client séparé.
6. Lance `npm run typecheck` puis `npm run build`, et corrige jusqu'à zéro erreur.
7. Ouvre la page avec `npm run dev`, fais une capture à 1440 px de large (390 px pour le mobile) et compare-la à la capture de référence. Corrige les écarts visibles.
8. Coche l'écran dans `docs/ecrans.md` (ajoute « fait » dans la dernière colonne) et fais un commit court en français.
