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

### Rôles de l'équipe Fondation (validés le 27 novembre)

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
| B. Simplifier | Menu Fondation en 7 entrées et filtré par rôle, statuts de demande unifiés, demande université en 2 étapes, aspect humain dans chaque espace | Fait (27 nov.) |
| C. Rendre réel (sans base) | Routes par identifiant, filtres et recherche actifs, décisions avec motif, confirmation, message de succès et historique, validation bloquée tant que les vérifications manquent, mot de passe oublié | Fait (27 nov.), listes secondaires à finir |
| D. Mobile | Barre de navigation en bas sous 768 px, barre d'action fixe sur les pages de décision | Fait (27 nov.) |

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
- [x] Écrans basculés sur le moteur (28 novembre) : inscription université, activation école, invitations, université (lien, émargement, présence, proposer un profil), tisseur (profil, proposer une intervention, accueil mobile), Fondation (créer une session, administration, paramètres, partenaires, assistants), bêta bailleurs et entreprises. `getEcran` ne sert plus qu'à des textes (site public, FAQ, listes d'options), sauf deux exceptions notées ci-dessous.
- [x] Bêta : les rapports du bailleur ne montrent que les rapports publiés (avec page imprimable par rapport) ; les collaborateurs de l'entreprise viennent de l'état de démo (29 novembre).

#### Lot B, ce qui est fait

- [x] Menu Fondation en 7 entrées (Accueil, Demandes, Agenda, Réseau, Impact, Partenaires bêta, Réglages), onglets regroupés, entrée allumée sur tous ses onglets, anciennes routes valides (redirections)
- [x] Rôles Fondation et menus filtrés ; sélecteur de rôle sous le nom, mémorisé ; écran Équipe et rôles avec la matrice de droits ; bandeau « lecture seule » selon le rôle
- [x] Statuts unifiés (`lib/statuts.ts` : propriétaire, délai, couleur, action), composant `StatutDemande`, filtres de la file et timeline du détail
- [x] Demande en 2 étapes (le besoin ; le tisseur et l'envoi), « Laisser la Fondation choisir » par défaut, accord de relais et envoi sur la même page. Même moteur pour l'école.
- [x] Université : un seul QR code par session (émargement puis avis à la clôture), QR d'avis de secours
- [x] Proposer un tisseur : thème d'abord, puis distance ; carte en vue secondaire
- [x] Visages partout (photos des tisseurs, avatars chaleureux pour l'équipe et les établissements), contact nommé « Awa Diop » avec « Écrire à Awa » dans les espaces Université, École et Intervenant
- [x] « Derrière ce chiffre » à côté des indicateurs (accueils, impact)
- [x] Gratitude : « Ce que les jeunes retiennent de vous » et merci signé pour le tisseur ; l'établissement voit le visage du tisseur et lui laisse un mot relayé par la Fondation
- [x] Étapes fêtées (première session, 100 jeunes, un an), confirmations rassurantes, refus motivés avec une suite proposée
- [x] Accueil Université sur le même moteur que l'accueil École (spotlight, fil d'activité avec visages, prochaines rencontres)

#### Lot C, ce qui est fait

- [x] État de démonstration navigateur (`lib/demo/etat.tsx` : contexte, réducteur `lib/demo/actions.ts`, sauvegarde locale, synchronisation entre onglets), initialisé depuis `monde.ts` ; « Réinitialiser la démo » dans Réglages (onglet Équipe et rôles)
- [x] Routes par identifiant : `/fondation/demandes/[id]`, `/fondation/intervenants/[id]`, `/fondation/etablissements/[id]`, `/universite/demandes/[id]`, `/ecole/sessions/[id]` ; `/detail`, `/fiche`, anciennes étapes et validations redirigent
- [x] Filtres, onglets et recherche dans l'URL, pagination exacte : demandes, alertes, tisseurs, établissements, mes demandes, élèves, agenda (semaine)
- [x] Décisions : fenêtre nommée, motif obligatoire (décliner, refuser, annuler, suspendre), récapitulatif du message et du destinataire, message de succès avec « Annuler » 5 s, ligne d'historique et de journal, compteurs mis à jour
- [x] Garde-fous de validation (établissement et tisseur) avec info-bulle de ce qui manque
- [x] Chaque personne reste dans son espace (« Voir le suivi », « Voir le profil » ouvrent des fiches Fondation)
- [x] Parcours rejoués en démo et testés (`tests/parcours`) : onboarding d'un établissement (inviter, activer, valider), validation ou refus d'un tisseur, rendez-vous de bout en bout avec alerte et réaffectation, impact, rapport publié côté bailleur, demande université en 2 étapes, QR unique, import CSV avec autorisation parentale, demande et annulation de l'école, réponse du tisseur, avis étudiant
- [x] Listes secondaires sur le moteur : catalogue des tisseurs côté université (domaine, recherche, tri dans l'URL, « Demander ce tisseur »), évaluations université (même moteur que la Fondation), sessions du tisseur (à venir, passées, gratitude), supports déposés par session, chiffres bailleur et programme santé calculés, totaux entreprise calculés depuis la liste
- [x] Candidature de tisseur : les étapes d'inscription gardent un brouillon, bloquent la suite tant qu'un champ obligatoire ou la charte manque, et la dernière étape crée la candidature (vérifications « charte » faite, « métier » et « entretien » à faire) visible dans les validations de la Fondation
- [x] Agenda façon calendrier classique : vues jour, semaine (grille horaire) et mois, mini-calendrier, filtre par établissement, carte détaillée qui s'ouvre au clic (statut, lieu, référent, tisseur, public ou effectif, bilan, supports, alerte, lien vers la demande ou réaffectation)

#### Lot D et qualité, ce qui est fait

- [x] Sous 768 px : menu latéral masqué, barre de navigation en bas (4 entrées par espace et tiroir « Plus », avec le sélecteur de rôle), raccourci Ctrl K masqué
- [x] Barre d'action fixe en bas sur les pages de décision : proposition du tisseur (Accepter, Proposer une autre date, Décliner), confirmation de créneau, clôture de l'émargement, envoi de demande, validations, import d'élèves
- [x] Cibles tactiles de 44 px et aucun débordement horizontal à 375 px, vérifiés sur les 107 routes ; tableaux en cartes sous 768 px
- [x] Accessibilité : 77 champs reliés à leur label (plus aucun champ sans nom sur l'ensemble des routes), un seul h1 par page, focus visible, fenêtres qui gardent puis rendent le focus (Échap pour fermer), icônes seules nommées, lien d'évitement « Aller au contenu »
- [x] Un seul bouton principal par écran (vérifié automatiquement sur les espaces connectés)
- [x] Images : `next/image` pour les visages et le spotlight ; og:image générée pour le site (carte sans photo, pour ne jamais recadrer la signature Falcon)
- [x] Photos du site vitrine servies par `next/image` (composant `Photo`), cadrages et signature Falcon contrôlés en 1440, 390 et 375 px ; une seule image préchargée par page
- [x] Contraste : `npm run check:contraste` (113 paires des espaces connectés, dans la CI) et `scripts/contraste-site.mjs` (34 paires du site) ; toutes au niveau AA. Limite : les couleurs propres aux media queries et le texte posé sur photo ne sont pas mesurés.

Le lot C remplace l'ancien lot 1 « authentification réelle » tant que Supabase n'est pas validé : l'état vit dans le navigateur (données fictives), avec la même interface de données que celle qui servira à Supabase.

## Refonte du 30 novembre 2026 (brief « Les tisseurs de destins »)

Brief du programme (plaque signée Amadou Diaw) : mécénat de compétences, pont entre le monde éducatif et le monde économique, rencontres régulières, vision concrète des métiers, culture de collaboration. Ambition : « Par cette initiative, nous tissons ensemble des liens solides qui façonnent des destins prometteurs pour l'Afrique. »

- [x] Logo officiel de la Fondation M (`design/assets/logo-fondation-m.svg`, composant `components/logo.tsx`) dans le menu, le site, la connexion, l'inscription et l'étudiant ; icône de l'application refaite sur le M
- [x] Nom du programme écrit partout « Les tisseurs de destins » (au pluriel) ; textes du site recentrés sur le brief, citation remplacée par l'ambition du Président
- [x] Site : marges des sections réduites, chaque section tient dans l'écran (min-height 100svh)
- [x] Connexion, inscription et onboarding tenus dans la hauteur de l'écran
- [x] Plus aucun bouton en texte souligné : vrais boutons pilule avec fond (panneaux, site, cookies, fil d'Ariane, connexion, inscription) ; survols animés sur tous les boutons et cartes cliquables (`app/styles/refonte.css`)
- [x] Cartes et lignes entièrement cliquables : un clic n'importe où suit le lien principal (`carte-cliquable` et `lien-carte`, gestionnaire dans `components/app-shell.tsx`), les autres boutons gardent leur action
- [x] En-tête unique sur tous les écrans : textes à gauche, boutons à droite
- [x] Filtres harmonisés (`components/filtres.tsx`) : une seule barre (recherche, menus, export à droite), en-têtes de tableau triables et filtrables (demandes, établissements, utilisateurs), même système pour les tisseurs et les établissements du Réseau, alertes filtrées par leurs cartes
- [x] Onglets : un seul style, l'onglet actif est bien visible (Partenaires compris)
- [x] Réglages : préférences personnelles et paramètres de la plateforme réunis sur un seul écran (`/fondation/parametres`), l'ancienne adresse redirige

## Retours du 30 novembre 2026 (note de cadrage)

Retours de Falcon après lecture de la plateforme, avec la note de cadrage (personas Samirath, Mme Lemare, M. Diaw, M. Baïla, Falilou).

- [x] **Établissement : un seul persona.** Universités, collèges et lycées partagent l'espace `/etablissement`, incarné par Mme Claire Lemare, directrice des relations extérieures et internationales du Groupe ISM (note de cadrage). Le menu et les pages s'adaptent au type : élèves mineurs, autorisations parentales et feuille de présence pour un collège ou un lycée ; lien d'inscription, QR code et émargement pour le supérieur. Un sélecteur de démonstration montre l'espace côté UGB (Moussa Sarr) ou côté lycée Les Manguiers (Mme Sow, nouvelle référente). Les anciennes adresses `/universite/*` et `/ecole/*` redirigent.
- [x] Groupe ISM dans les données : quatre sessions de l'UCAD et une session à venir passent à l'ISM, pour garder les chiffres de référence des maquettes (744 avis, 42 sessions) ; demande 0150 « Le droit des affaires pour entreprendre », Baïla Diallo souhaité, à confirmer.
- [x] **Assistant en vrai chatbot** : un panneau de conversation ouvert depuis la barre du haut ou Ctrl K (Cmd K), dans tous les espaces, qui garde la conversation de page en page. Réponses calculées à l'instant par le moteur, avec liens vers les vraies pages ; quand il ne sait pas, il le dit et propose d'écrire à l'équipe. Ce n'est pas un modèle de langage : brancher un modèle (Claude) demanderait une clé et un serveur, à décider avec Supabase.
- [x] **Notifications en panneau** sous la cloche (Échap, clic en dehors), chaque nouvelle mène à sa page ; l'historique complet reste accessible.
- [x] **Cartes des tableaux de bord cliquables** : Fondation, établissement, tisseur, mécène, entreprise.
- [x] **Espace mécène de M. Diaw**, visible en production (sur invitation, hors bêta) et proposé sur la page de connexion : jeunes rencontrés grâce à lui, rencontres soutenues et fréquence, part de filles, tranches d'âge, soutien utilisé par programme fléché (UGB, lycée Les Manguiers), fiches de terrain (établissement, ville, tisseur, chiffres, parole anonyme), prochaines rencontres où passer saluer les jeunes (« Je viendrai » prévient la Fondation).
- [x] Profil des présents calculé et agrégé par session (filles, tranches d'âge), jamais nominatif (`profilJeunes`, `frequenceMensuelle` dans `lib/moteur.ts`).
- [x] **Maquettes en référence, refonte permise** (décision de Falcon, 30 novembre) : inscrite dans `CLAUDE.md`. Premiers écrans épurés : accueils sur une même structure (salutation, chiffres clés cliquables, ce qui est à faire, côté humain une seule fois). Accueil Fondation : quatre chiffres (à traiter, alertes, sessions à venir, jeunes émargés) au lieu d'un compteur répété trois fois et du bloc « Ce trimestre » en double. Accueil établissement : chiffres clés remontés en haut, citation en double retirée. Accueil tisseur : le palier « 200 jeunes » devient « Cap des 200 jeunes franchi » pour ne plus contredire le vrai total. Détail d'une demande : alerte et échéance réunies dans un seul encadré.
- [x] **Refonte, second passage sur tous les autres écrans** (45 écrans des espaces, inscription, activation, étudiant) : dépôt de fichier en français aux couleurs Astre au lieu du champ natif « Choose File » (supports du tisseur, import des élèves, document d'une demande) ; mentions « bêta » retirées côté partenaires (note, matrice des rôles, paramètres, rapports, invitation) ; liste des demandes de la Fondation sans la colonne « Type », déjà donnée par les filtres ; alertes à deux boutons et un lien « Marquer comme résolue » ; un seul bouton principal sur « Mes demandes » de l'établissement ; historique des notifications cliquable sur toute la ligne, sans bouton « Ouvrir » ; « 1 collège ou lycée » au lieu de « 1 écoles » ; menu du mécène « Mes échanges » ; invitation du mécène individuel sans champ « Organisation », signée par la bonne personne. Écrans jugés déjà clairs et laissés tels quels : agenda, impact, évaluations, fiches, formulaires d'inscription, parcours étudiant. L'émargement et le QR de session restent deux écrans : l'un pilote la séance, l'autre se projette puis ouvre les avis.
- [x] **Incohérences corrigées** : chaque rapport d'impact a son destinataire (`bailleurId`) ; l'espace de M. Diaw ne montre plus les rapports du Fonds Teranga ; le générateur de rapport choisit le mécène ou le partenaire et calcule les chiffres sur ses seuls programmes (`statsBailleur`) ; code mort de l'ancien accueil bailleur retiré ; « Référent d'établissement » au lieu de « Référent université » et « Référent école » ; filtre et export « Collèges et lycées » au lieu de « Écoles » ; `CLAUDE.md` à jour sur l'organisation des composants.

Reste ouvert après ces retours : canal de témoignage des étudiants sur la qualité des intervenants (besoin de Falilou : un retour qui ne peut pas être bloqué par l'administration) ; notifications propres au mécène (visites, événements) ; recommandation d'un tisseur selon la personnalité de l'étudiant (besoin de Mme Lemare).

## Optimisation du site public (29 novembre 2026)

Même méthode que pour la plateforme : mesure de départ, une seule source de données, chiffres calculés, contrôles automatiques. Mesures sur les 11 pages du site, en 1440 et 390 px (`next start`, Playwright et axe-core).

- [x] Structure commune dans `app/(site)/layout.tsx` : un seul en-tête (bannière), un `<main>`, un seul pied de page (au lieu de deux, desktop et mobile), lien « Aller au contenu ». Le squelette de chargement, inutile sur des pages statiques, est retiré : il décalait la page au chargement.
- [x] Sections : les maquettes sont des cadres de 900 px. Sur le site, une section garde 900 px minimum mais grandit avec son contenu au lieu de le couper (liste des récits, FAQ dépliée, texte d'un récit).
- [x] Récits : source unique `lib/site/recits.ts` (8 récits), une adresse par récit (`/recits/[slug]`, pages statiques, image de partage par récit), `/recits/article` redirige vers le premier récit. Accueil, page Récits et « À lire aussi » lisent la même liste. Filtre gardé dans l'adresse (`?categorie=portraits`).
- [x] Chiffres calculés par le moteur (`chiffresPilote`, `partenairesSite` dans `lib/moteur.ts`) : accueil, aperçu de l'espace partenaire (Soutenir), textes des récits. « Ils tissent avec nous » liste les universités qui ont accueilli une session et les partenaires actifs.
- [x] Plus aucun emplacement « Cliquer pour ajouter votre photo » : équipe en initiales (depuis l'équipe du monde de démo), coordonnées de la Fondation sur Contact, aperçu chiffré de l'espace partenaire sur Soutenir, motif tissé pour les récits sans photo.
- [x] Formulaire de contact réel : champs obligatoires vérifiés à la sortie du champ, erreur effacée dès la correction, focus sur le premier champ à reprendre, profil choisi d'avance par le lien (`/contact?profil=partenaire`).
- [x] Référencement : adresse publique unique (`lib/site/url.ts`, `NEXT_PUBLIC_SITE_URL`), URL canoniques sur le domaine public en production, plan du site généré (pages et récits, dates), robots.txt qui exclut aussi `/documents` et `/contact/merci`, données structurées schema.org (organisation, site, récit, FAQ, fil d'Ariane), favicon et icône d'écran d'accueil, couleur de thème.
- [x] Poids : la démonstration des espaces (monde, réducteur, rôle) n'est plus chargée par le site public (`components/fournisseurs-demo.tsx` dans les layouts des espaces, de l'inscription, de l'activation, de l'étudiant et des documents) ; pas de préchargement des pages de connexion depuis le site ; photos en AVIF puis WebP, cache long.
- [x] Menu mobile : « Se connecter » et « Soutenir la Fondation » ajoutés, fermeture par Échap et au changement de page.
- [x] Textes alignés sur la décision 2 (universités, collèges et lycées dans le pilote) : FAQ, page La Fondation, récits.
- [x] 13 nouveaux parcours Playwright (structure, axe-core sans violation WCAG A et AA, données structurées, récits et redirection, chiffres, formulaire, plan du site, menu mobile, site sans la démonstration).

| Mesure (11 pages, 2 tailles) | Avant | Après |
| --- | --- | --- |
| Règles d'accessibilité en défaut (axe-core) | 33 | 0 |
| Images vides (emplacements de photo) | 20 | 0 |
| Pieds de page par page | 2 | 1 |
| Pages avec données structurées | 0 | 10 sur 11 (la confirmation d'envoi n'est pas indexée) |
| Photos, accueil en 1440 px | 431 Ko | 240 Ko |
| Décalage de mise en page (CLS) | 0 | 0 |

Reste : photos de l'équipe de la Fondation (initiales en attendant), domaine définitif (à mettre dans `NEXT_PUBLIC_SITE_URL`), envoi réel du formulaire de contact (avec la base de données).

## Avancement du front (23 novembre 2026)

- [x] Projet Next.js qui compile (typecheck et build sans erreur)
- [x] Styles Astre complets, générés depuis `fm.css` et les styles des maquettes
- [x] Coques des espaces Fondation, Université, Intervenant, École, Bailleur, Entreprise
- [x] 102 écrans portés, comparés à leurs captures à 1440 px (390 px pour le mobile)
- [x] Données de démo par écran dans `lib/demo/ecrans/`, lues via `getEcran()` de `lib/data.ts`
- [ ] Brancher Supabase (comptes, rôles, invitations), en attente de validation
- [x] Données de démo par écran remplacées par des modèles métier partagés (`lib/demo/monde.ts`, `lib/moteur.ts`) ; les données d'écran restantes ne portent que des textes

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
- [x] Noms et droits des 4 rôles de l'équipe Fondation : validés par Falcon le 27 novembre (Direction et administration, Coordination des sessions, Réseau des tisseurs, Impact et partenariats).
- [x] Réseaux sociaux : pas de liens vers des comptes de la Fondation sur le site (décision de Falcon du 29 novembre). Les boutons de partage d'impact des tisseurs restent.
- [x] Bailleurs : sur invitation uniquement (décision du 27 novembre). Pas d'inscription libre.
- [x] Preuve du rôle d'un représentant d'université (proposition validée par Falcon le 27 novembre) : 1) adresse e-mail institutionnelle au domaine de l'université ; 2) lettre de désignation signée par le recteur, le doyen ou le chef de service, déposée en PDF à l'étape « justificatif » ; 3) appel de vérification de la Fondation au standard de l'université avant de cocher « rôle du référent vérifié ». Une adresse hors domaine ne bloque pas l'inscription mais la signale pour une vérification renforcée.
- [x] Stack technique : Next.js et Vercel (23 novembre). Supabase en attente de validation.

## Écarts assumés avec les maquettes

- Lot A (26 et 27 novembre) : la demande 0142 de l'UGB est reçue le 24 novembre (et non le 11) pour que l'échéance de 72 h soit vraisemblable au jour de la démo ; elle est « En recherche » (la Fondation n'a pas encore proposé de tisseur). Les intervenants fictifs des maquettes (Fatou Sow, Mamadou Diallo) deviennent des candidatures ; seuls les 7 tisseurs photographiés sont validés. Le compteur « 38 validés » des maquettes devient le vrai compte (7).
- Site public : les versions mobiles courtes des maquettes (accueil, la Fondation, devenir tisseur, contact) sont remplacées par la version longue rendue responsive, pour n'avoir qu'un h1 et une seule structure.
- Lot B : la demande université passe de 4 à 2 étapes (maquettes Demande, UnivDemande1, 3 et 4 fusionnées) ; l'école utilise le même formulaire (classe et effectif, sans noms d'élèves) au lieu de la réservation directe et du choix des élèves (EcoleReserver, EcoleReserver2). L'annulation de l'école se fait dans une fenêtre motivée (EcoleAnnuler). Le QR d'avis projeté (UnivQR) devient le QR unique de la session.
- 28 novembre : à l'inscription université, le domaine de l'université et la lettre de désignation remplacent la « lettre de mission » des maquettes (décision sur la preuve du rôle). Les indicateurs sans donnée (« Vues », « +6 en 5 minutes ») et quelques éléments de maquette restés figés (signalements, état de la plateforme, co-intervenant) sont retirés. La convention Fondation et école contient trois clauses proposées : gratuité, tacite reconduction annuelle, préavis d'un mois. Falcon les retient le 29 novembre en attendant la relecture du juriste.
- Pied du site : pas d'icônes de réseaux sociaux (décision du 29 novembre).
- Accueil, « Pourquoi nous existons » : le motif de fils tissés laisse place à une photo de jeunes à Saint-Louis (30 novembre, demande de Falcon).
- 30 novembre : les espaces Université et École (maquettes `universite__` et `ecole__`) deviennent un seul espace Établissement. L'accueil du bailleur (BailleurAccueil) est refondu pour le mécène selon la note de cadrage. La page Assistant (AssistantFondation) devient un panneau de conversation.
- Site public, 29 novembre : les récits de la maquette pointaient tous vers le même article ; chacun a maintenant sa page et son texte (dont un portrait d'Aïssatou, pour que « Lire son histoire » mène à son histoire). Le chiffre « 9 / 10 » mesure la part d'avis à 4 ou 5 étoiles : il est présenté comme « étudiants satisfaits de leur rencontre » et non « plus sûrs de leur choix ». Les chiffres de l'accueil (1 840 jeunes, 42 sessions dans 5 universités, 38 tisseurs) deviennent ceux du moteur (1 446 jeunes, 42 sessions dans 6 établissements, 7 tisseurs). Les portraits de l'équipe et la photo des locaux, absents, sont remplacés par des initiales et les coordonnées.

- 30 novembre, refonte du brief : les rangées de filtres en pastilles de la Fondation (file des demandes, réseau, administration, alertes) deviennent une barre unique avec menus et des en-têtes de tableau triables et filtrables ; les paramètres de la plateforme (AdminParametres) rejoignent les préférences personnelles sur un seul écran ; les liens soulignés des maquettes deviennent des boutons.

- Espace école : les maquettes montrent une réservation directe d'un créneau. L'application applique la décision « sessions pour tout le monde » : menus « Demander » et « Sessions » (routes `/ecole/demander` et `/ecole/sessions`), bouton « Envoyer la demande à la Fondation », étapes « La Fondation étudie votre demande, elle sollicite l'intervenant, session validée, mise en relation ». Les maquettes et captures de l'école sont à mettre à jour dans le même sens.
- File des demandes de la Fondation : ajout du type « École vers Fondation » et d'un filtre « Écoles ».

- Espace école, élèves mineurs : plus de téléphone dans « Mes élèves » et l'import CSV (colonne « Autorisation parentale »), convocation remise par l'école, émargement sur feuille de présence, suivi d'un élève sans citation ni « prochaine étape » tirées de ses évaluations, durées de conservation dans les paramètres de la Fondation.

## Reste à maquetter avant ou pendant le développement

- [x] Mot de passe oublié (développé sans maquette, gabarit de la connexion)
- [x] Aide et paramètres personnels par espace (Fondation adaptée au rôle de démo), entrées remises dans le menu et le tiroir mobile
- [x] Modèles de messages par événement dans Réglages (15 modèles, aperçu rempli, jamais de SMS ni de WhatsApp vers un mineur ou un parent, pas de relance à 3 mois) ; aucun envoi réel tant qu'il n'y a pas de serveur
- [x] Fil de messages par demande : l'établissement et le tisseur écrivent à la Fondation, qui relaie ; coordonnées bloquées ; non-lus comptés
- [x] Liste complète des demandes côté université (développée sans maquette, gabarit de la file)
- [x] Exports CSV (file des demandes, établissements, tisseurs, utilisateurs, élèves avec avertissement) et PDF par impression (rapport, convocation)
- [x] Pages d'erreur et de chargement par espace, page introuvable, erreur globale, états vides rassurants sur les listes
- [x] Tablette (768 à 1100 px) : menu en rail d'icônes dépliable, grilles en 2 colonnes, agenda tenu sans défilement ; aucun débordement à 768, 820 et 1024 px
- [x] Pages restantes du site vérifiées à 390 et 375 px (cibles 44 px, menu burger corrigé, bandeau cookies sur toutes les pages)
- [x] Textes légaux rédigés en projet (mentions, confidentialité, cookies), à valider par un juriste ; informations réelles « À compléter par la Fondation »
- [x] Lettre d'autorisation parentale et charte du tisseur (projets, `docs/conformite/`), imprimables sous `/documents`
- [x] Dossier de déclaration CDP, registre des traitements et convention type Fondation et école (projets, `docs/conformite/`) ; 11 questions pour le juriste à la fin de `declaration-cdp.md`
