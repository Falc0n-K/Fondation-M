# Fondation M : roadmap produit (MVP, bêta, V2)

Version de travail synchronisée avec le doc roadmap sur claude.ai (révision du 13 novembre 2026). À mettre à jour après chaque étape majeure.

Dépôt GitHub : https://github.com/Falc0n-K/Fondation-M (créé le 23 novembre 2026 avec les maquettes, les captures et le contexte Claude Code).

## Vue d'ensemble

102 écrans maquettés : 92 pour le MVP, 10 pour la bêta (bailleurs, entreprises, génération de rapports), aucun pour la V2.

| Phase | Périmètre |
| --- | --- |
| MVP | Pilote : demandes et réservations d'intervenants, sessions, QR code, évaluation, pilotage par la Fondation, site vitrine |
| Bêta | Espace bailleur, rapports d'impact partagés, espace entreprise |
| V2 | Collèges et écoles primaires, orientation selon la personnalité, suivi dans la durée, app mobile intervenants |

## Parcours couverts par les maquettes

| Parcours | Écrans principaux |
| --- | --- |
| Fondation 1. Onboarder une école | InviterEcole, EcoleActiv1 à 3, AdminValidations |
| Fondation 2. Valider un intervenant | IntervenantFiche, ProposerIntervenant, AdminValidations |
| Fondation 3. Superviser les rendez-vous | Sessions (agenda), Alertes, DemandeProposer (carte) |
| Fondation 4. Piloter l'impact | Impact (12 indicateurs, par établissement et secteur) |
| Fondation 5. Rendre compte | RapportGenerer, espace bailleur |
| École 1. Activer son compte | EcoleActiv1 à 3 |
| École 2. Enregistrer ses élèves | EcoleEleves, EcoleImport |
| École 3. Demander une session (validée par la Fondation) | EcoleReserver, EcoleReserver2 |
| École 4. Préparer | EcoleRendezVous (rappel J-2, convocation) |
| École 5. Annuler ou reprogrammer | EcoleAnnuler |
| École 6. Suivre ses élèves | EcoleSuiviEleve |

## Indicateurs d'impact retenus

- Portée : jeunes émargés, taux de présence, sessions, heures données.
- Qualité : note de l'intervenant, gain de connaissance (avant et après, sur 5), part d'élèves avec une prochaine étape, recommandation.
- Fonctionnement : délai de traitement des demandes, taux d'acceptation, fidélité des tisseurs, couverture géographique.
- Effet durable : passage à l'action à 3 mois (court SMS ou e-mail aux volontaires).

## Plan de développement

Lots d'environ deux semaines pour une petite équipe (un dev front, un dev back, un designer à temps partiel). Durées à confirmer.

| Lot | Contenu | Prérequis | Livrable | Statut |
| --- | --- | --- | --- | --- |
| 0. Cadrage | Les 3 décisions, rôles Fondation, règles de données personnelles, choix de la stack | Validation Fondation | Specs à jour | [ ] |
| 1. Socle | Comptes, rôles, invitations par lien, activation, validation (Fondation, école, université, intervenant) | Lot 0 | On peut inviter, activer et valider chaque profil | En cours : les 102 écrans maquettés sont développés en données de démo (6 espaces, onboarding, étudiant mobile, site vitrine responsive). Reste : authentification, rôles et invitations réels (Supabase en attente) |
| 2. Annuaire et réservation | Profils intervenants (métier, secteur, format, localisation), créneaux, recherche, carte de proximité, demande ou réservation | Lot 1 | Une école réserve, l'intervenant est notifié | [ ] |
| 3. Élèves et convocations | Ajout manuel et import CSV, assignation élève ou groupe, convocation avec deux questions, rappel J-2, lien de session, support de l'intervenant | Lot 2 + décision données | Les élèves reçoivent leur convocation | [ ] |
| 4. Jour J | Émargement QR, évaluation en deux écrans, annulation et reprogrammation avec motif | Lot 3 | Présence réelle et avis collectés | [ ] |
| 5. Supervision | Agenda global, alertes, relance et réaffectation, notifications | Lot 4 | La Fondation pilote tous les rendez-vous | [ ] |
| 6. Impact et suivi | Tableau d'impact, historique par élève, partage d'impact sur les réseaux, accueil humain (spotlight, fil d'activité) | Lot 4 | Premiers chiffres du pilote | [ ] |
| 7. Bêta | Espace bailleur, rapports, espace entreprise, assistant | Lot 6 | Ouverture aux bailleurs et entreprises | [ ] |

## Audit du 26 novembre 2026 et lots A à D

Audit de la production v0.1.0 (doc « Audit plateforme Fondation M v0.1.0 » sur claude.ai). Décisions de Falcon le 26 novembre :

- [x] **5 espaces conservés, un par persona du MVP**, chacun avec son interface et son parcours (journey map) : Fondation, Université, École (collèges et lycées), Intervenant, Étudiant. Bailleurs et entreprises restent en bêta, masqués en production.
- [x] **Menu Fondation en 7 entrées** : Accueil, Demandes (avec les alertes), Agenda, Réseau (intervenants, établissements, validations), Impact (indicateurs, évaluations, rapports), Partenaires (bêta), Réglages (équipe, administration, paramètres, journal).
- [x] **Lycées et collèges dans le pilote** avec les universités (décision déjà prise le 23 novembre, confirmée).
- [x] **Pas encore de Supabase** : données fictives cohérentes partout, issues d'un seul jeu de données (`lib/demo/monde.ts`), compteurs calculés.
- [x] **Aspect humain renforcé** au-delà du ton : visages plutôt qu'initiales, un contact nommé à la Fondation dans chaque espace, la parole des jeunes à côté des chiffres, remerciements après chaque session.

### Rôles de l'équipe Fondation (proposition du 26 novembre, à valider)

| Rôle (code) | Nom proposé | Ce que le rôle fait | Entrées du menu |
| --- | --- | --- | --- |
| `fondation_admin` | Direction et administration | Équipe, rôles, paramètres, validation des établissements, vue complète | Les 7 |
| `fondation_coordination` | Coordination des sessions | Demandes, agenda, alertes, proposition et réaffectation des tisseurs | Accueil, Demandes, Agenda, Réseau (lecture) |
| `fondation_intervenants` | Réseau des tisseurs | Candidatures, validation et suivi des intervenants, modération des avis | Accueil, Réseau, Agenda (lecture), Impact (évaluations) |
| `fondation_impact` | Impact et partenariats | Indicateurs, évaluations, rapports, relation bailleurs | Accueil, Impact, Partenaires |

### Lots

| Lot | Contenu | Statut |
| --- | --- | --- |
| A. Nettoyer | Textes provisoires retirés, jeu de données fictif unique et cohérent, entrées non prêtes masquées, bêta masquée, SEO (titres, robots, sitemap, noindex), avis étudiant sans note présélectionnée | Fait (27 nov.) |
| B. Simplifier | Menu Fondation en 7 entrées et filtré par rôle, statuts de demande unifiés, demande université en 2 étapes, aspect humain dans chaque espace | À faire |
| C. Rendre réel (sans base) | Routes par identifiant, filtres et recherche actifs, décisions avec motif, confirmation, message de succès et historique, validation bloquée tant que les vérifications manquent, mot de passe oublié | À faire |
| D. Mobile | Barre de navigation en bas sous 768 px, barre d'action fixe sur les pages de décision | À faire |

#### Lot A, ce qui est fait

- [x] Compilation vérifiée (typecheck, lint, build) avant toute fonctionnalité
- [x] `npm run check:contenu` : échoue si « [ ... ] », « à remplacer », « exemple », « Exemples de valeurs » ou un tiret long reviennent dans `app/`, `lib/`, `components/`. Lancé dans la CI.
- [x] `lib/demo/monde.ts`, source unique : 7 établissements (UGB, UCAD, UASZ, UADB, UIDT, Lycée Les Manguiers, Collège Les Filaos), référents, équipe (Awa Diop, Samirath Ndiaye, Pape Lo, Marième Touré), 7 tisseurs et 2 candidatures, demandes avec historique daté, sessions, émargements, avis, alertes, notifications, journal
- [x] `lib/moteur.ts` : tous les compteurs, taux et totaux calculés ; `lib/data.ts` les expose côté serveur, `lib/demo/etat.tsx` côté navigateur
- [x] Test de cohérence (`npm test`) : demande 0142 identique partout, 371 émargés à l'UGB, 744 avis et 42 sessions ce trimestre, compteurs égaux aux listes
- [x] Écrans passés par le moteur : accueils Fondation, Université, École, Intervenant ; file, détail et proposition des demandes ; alertes ; notifications (4 espaces) ; réseau (tisseurs, établissements, validations) ; impact ; évaluations ; agenda ; équipe et rôles ; journal
- [x] Entrées masquées : Aide, Paramètres (sans écran), assistant et cloche là où l'écran n'existe pas ; écran « Cet écran arrive bientôt » supprimé
- [x] Mot de passe oublié (`/mot-de-passe-oublie`), un bouton de démo par persona sur la connexion
- [x] Avis étudiant sans note présélectionnée
- [x] Site : un seul h1 par page (structure responsive unique), liens « # » remplacés (partage, agenda, cookies, sommaire), bandeau « Version de démonstration »
- [ ] Écrans restant sur leurs données d'écran (`getEcran`) : inscription, activation, bailleurs, entreprises, élèves et suivi de l'école, pages secondaires de l'université et de l'intervenant. À basculer au fil des lots B et C.

Le lot C remplace l'ancien lot 1 « authentification réelle » tant que Supabase n'est pas validé : l'état vit dans le navigateur (données fictives), avec la même interface de données que celle qui servira à Supabase.

## Avancement du front (23 novembre 2026)

- [x] Projet Next.js qui compile (typecheck et build sans erreur)
- [x] Styles Astre complets, générés depuis `fm.css` et les styles des maquettes
- [x] Coques des espaces Fondation, Université, Intervenant, École, Bailleur, Entreprise
- [x] 102 écrans portés, comparés à leurs captures à 1440 px (390 px pour le mobile)
- [x] Données de démo par écran dans `lib/demo/ecrans/`, lues via `getEcran()` de `lib/data.ts`
- [ ] Brancher Supabase (comptes, rôles, invitations), en attente de validation
- [ ] Remplacer les données de démo par écran par des modèles métier partagés (demandes, sessions, élèves, établissements)

## Décisions à prendre

- [x] **Rendez-vous ou sessions.** Décidé : **sessions pour tout le monde**. La Fondation est l'instance de validation et la plaque tournante. Elle peut organiser elle-même des sessions dans des établissements. Les établissements (universités et écoles) peuvent aussi demander un intervenant pour leurs sessions, en choisissant celui qui leur convient, mais la demande passe par la Fondation qui la valide ou non. Aucun contact entre un établissement et un intervenant tant que la session n'est pas validée.
- [x] **Universités ou écoles dans le pilote.** Décidé : universités et écoles (collèges et lycées) dans le pilote. La décision sur les données des élèves mineurs devient donc indispensable avant le lot 3.
- [x] **Élèves identifiés (mineurs).** Décidé : **l'école est l'intermédiaire pour tout ce qui touche aux mineurs, et la plateforme ne garde que le strict nécessaire**.
  - Données d'un élève mineur : prénom, nom, classe, filière visée. Aucun téléphone (ni élève ni parent) : convocations et rappels passent par l'école.
  - Consentement : l'école recueille chaque année l'autorisation écrite des parents (modèle de lettre fourni par la Fondation) et la coche pour chaque élève. Sans autorisation, l'élève participe mais n'est compté que dans l'effectif, sans son nom. Photos et partage : accord séparé, refusé par défaut.
  - Jour J : émargement des mineurs par l'école sur la feuille de présence, pas de QR code à scanner pour signer. Avis anonymes, synthèse affichée à partir de 5 réponses. Pas de relance SMS à 3 mois pour les mineurs.
  - Accès : l'école voit ses élèves nominativement ; l'intervenant voit la classe et l'effectif, jamais les noms ; la Fondation voit des chiffres agrégés (nominatif seulement en cas d'incident). Les phrases « ce que j'ai appris » ne sont jamais reliées au nom d'un élève.
  - Conservation : identité des mineurs jusqu'à la fin de l'année scolaire + 1 an ; émargements nominatifs des mineurs 1 an, puis anonymisés ; étudiants majeurs 3 ans.
  - Protection : charte de l'intervenant (aucun échange de coordonnées, aucun contact hors session), un adulte de l'école présent à chaque session, visios par le lien de l'école. Pas d'extrait de casier judiciaire demandé : les intervenants sont des professionnels qualifiés, validés par la Fondation.
  - À faire valider par un juriste ou la CDP (Commission de protection des données personnelles) : déclaration du traitement (loi 2008-12), convention Fondation et école sur la responsabilité des données, lieu d'hébergement et transferts hors du Sénégal.
- [ ] Noms et droits des 4 rôles de l'équipe Fondation : proposition du 26 novembre ci-dessus, à valider.
- [ ] Adresses des comptes LinkedIn, Facebook, Instagram, YouTube et X de la Fondation (icônes retirées du pied du site en attendant).
- [ ] Bailleurs sur invitation uniquement ou inscription libre.
- [ ] Preuve du rôle d'un représentant d'université à l'inscription.
- [x] Stack technique : Next.js et Vercel (23 novembre). Supabase en attente de validation.

## Écarts assumés avec les maquettes

- Lot A (26 et 27 novembre) : la demande 0142 de l'UGB est reçue le 24 novembre (et non le 11) pour que l'échéance de 72 h soit vraisemblable au jour de la démo ; elle est « En recherche » (la Fondation n'a pas encore proposé de tisseur). Les intervenants fictifs des maquettes (Fatou Sow, Mamadou Diallo) deviennent des candidatures ; seuls les 7 tisseurs photographiés sont validés. Le compteur « 38 validés » des maquettes devient le vrai compte (7).
- Site public : les versions mobiles courtes des maquettes (accueil, la Fondation, devenir tisseur, contact) sont remplacées par la version longue rendue responsive, pour n'avoir qu'un h1 et une seule structure.
- Pied du site : les icônes des réseaux sociaux sont retirées tant que les adresses réelles des comptes de la Fondation ne sont pas fournies.

- Espace école : les maquettes montrent une réservation directe d'un créneau. L'application applique la décision « sessions pour tout le monde » : menus « Demander » et « Sessions » (routes `/ecole/demander` et `/ecole/sessions`), bouton « Envoyer la demande à la Fondation », étapes « La Fondation étudie votre demande, elle sollicite l'intervenant, session validée, mise en relation ». Les maquettes et captures de l'école sont à mettre à jour dans le même sens.
- File des demandes de la Fondation : ajout du type « École vers Fondation » et d'un filtre « Écoles ».

- Espace école, élèves mineurs : plus de téléphone dans « Mes élèves » et l'import CSV (colonne « Autorisation parentale »), convocation remise par l'école, émargement sur feuille de présence, suivi d'un élève sans citation ni « prochaine étape » tirées de ses évaluations, durées de conservation dans les paramètres de la Fondation.

## Reste à maquetter avant ou pendant le développement

- [x] Mot de passe oublié (développé sans maquette, gabarit de la connexion)
- [ ] Aide et paramètres par rôle
- [ ] Modèles de notifications (e-mail, SMS, WhatsApp)
- [ ] Fil de messages autour d'une demande
- [ ] Liste complète des demandes côté université
- [ ] Exports CSV et PDF
- [ ] États d'erreur, de chargement et de liste vide restants
- [ ] Versions tablette et mobile des espaces Fondation et université
- [ ] Versions mobiles des pages restantes du site
- [ ] Textes légaux (mentions, confidentialité, cookies)
- [ ] Modèle de lettre d'autorisation parentale et charte de l'intervenant (volet protection des mineurs)
- [ ] Déclaration à la CDP et convention type Fondation et école
