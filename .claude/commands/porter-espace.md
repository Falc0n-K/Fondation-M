---
description: Porter tous les écrans d'un espace, un par un
argument-hint: <fondation | universite | intervenant | ecole | etudiant | onboarding | beta | entreprise | site>
---

Porte tous les écrans de l'espace `$ARGUMENTS` listés dans `docs/ecrans.md` qui ne sont pas encore faits.

- Commence par afficher la liste et l'ordre que tu proposes (suivre l'ordre des parcours de `docs/roadmap.md`), puis enchaîne sans attendre de validation sauf blocage.
- Pour chaque écran, applique exactement la procédure de `/porter-ecran`.
- Mets en commun ce qui se répète (tableaux, cartes de personne, onglets, tiroirs) dans `components/` dès le deuxième usage.
- Après chaque écran : `npm run typecheck` et `npm run build` doivent passer. Commit à chaque écran.
- À la fin : mets à jour `docs/roadmap.md`, pousse la branche, et donne-moi la liste des écrans faits, des écarts restants avec les maquettes et des questions éventuelles.
