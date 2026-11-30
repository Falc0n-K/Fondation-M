> **Projet, à faire valider par un juriste ou la CDP avant usage.**
> Version de travail du 27 novembre 2026. Document interne de la Fondation, à tenir à jour à chaque nouvelle fonctionnalité.

# Registre des traitements de la plateforme

*Plateforme « Les tisseurs de destins », Fondation M. Loi n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel.*

Ce registre recense, traitement par traitement, ce que la plateforme fait des données personnelles. Il complète le dossier de déclaration à la CDP (`docs/conformite/declaration-cdp.md`), qui détaille les mesures de sécurité et les questions ouvertes.

## Responsable et mise à jour

| Rubrique | Réponse |
| --- | --- |
| Responsable du traitement | Fondation M, *À compléter par la Fondation* (adresse, représentant légal) |
| Personne chargée du registre | *À compléter par la Fondation* |
| Contact pour l'exercice des droits | *À compléter par la Fondation* |
| Hébergement de l'application | Vercel, *région à compléter par la Fondation* |
| Hébergement des données | *À compléter par la Fondation* (prestataire non validé) |
| Dernière mise à jour | 27 novembre 2026 |

## Vue d'ensemble

| N° | Traitement | Personnes | Durée de conservation |
| --- | --- | --- | --- |
| T1 | Comptes et accès | Équipe Fondation, référents, tisseurs, bailleurs, entreprises | *À compléter par la Fondation* |
| T2 | Validation des établissements et des référents | Référents d'établissement | *À compléter par la Fondation* |
| T3 | Candidatures et validation des tisseurs | Tisseurs | *À compléter par la Fondation* |
| T4 | Demandes et organisation des sessions | Référents, tisseurs, équipe Fondation | *À compléter par la Fondation* |
| T5 | Liste des élèves mineurs et autorisations parentales | Élèves mineurs, via l'établissement | Fin de l'année scolaire, puis un an |
| T6 | Émargement | Élèves mineurs, étudiants majeurs | Mineurs : un an puis anonymisé ; majeurs : trois ans |
| T7 | Avis et retours | Élèves, étudiants, tisseurs | Anonymes dès la saisie pour les jeunes |
| T8 | Relance à trois mois | Étudiants majeurs volontaires | Trois ans au plus |
| T9 | Mesure d'impact et rapports | Aucune donnée nominative | Chiffres d'ensemble |
| T10 | Photos | Élèves et étudiants ayant donné leur accord | *À compléter par la Fondation* |
| T11 | Journal des accès et des modifications | Tous les utilisateurs connectés | *À compléter par la Fondation* |

## T1. Comptes et accès

- **Finalité :** permettre à chacun de se connecter à son espace avec les droits de son rôle.
- **Personnes :** équipe de la Fondation (`fondation_admin`, `fondation_coordination`, `fondation_intervenants`, `fondation_impact`), référents (`universite`, `ecole`), tisseurs (`intervenant`), bailleurs et entreprises en bêta.
- **Données :** nom, adresse électronique, rôle, organisme, mot de passe chiffré, invitations et activations.
- **Base légale proposée :** exécution de la convention ou de l'engagement.
- **Destinataires :** administration de la Fondation.
- **Durée :** *À compléter par la Fondation.*

## T2. Validation des établissements et des référents

- **Finalité :** s'assurer que la personne qui ouvre un espace représente bien son établissement.
- **Données :** civilité, nom, fonction, coordonnées professionnelles, établissement, adresse électronique au domaine de l'établissement, lettre de désignation signée, trace de l'appel de vérification.
- **Base légale proposée :** exécution de la convention Fondation et établissement.
- **Destinataires :** `fondation_admin`.
- **Durée :** *À compléter par la Fondation.*

## T3. Candidatures et validation des tisseurs

- **Finalité :** valider les professionnels avant leur première session et gérer leur profil.
- **Données :** identité, coordonnées, métier, employeur ou statut, parcours, domaines, ville, disponibilités, photo de profil, charte signée, vérification du métier, entretien. Aucun extrait de casier judiciaire.
- **Base légale proposée :** engagement de bénévolat et consentement.
- **Destinataires :** `fondation_intervenants`, `fondation_admin`. Les établissements voient le profil public du tisseur, sans ses coordonnées.
- **Durée :** *À compléter par la Fondation* (proposition : durée de l'engagement, puis trois ans après la dernière session).

## T4. Demandes et organisation des sessions

- **Finalité :** recevoir les demandes, attribuer un tisseur, planifier, relayer les échanges, gérer annulations et remplacements.
- **Données :** établissement, référent, tisseur, thème, date, lieu ou lien de visioconférence fourni par l'établissement, effectif, classe, motifs d'annulation, messages relayés.
- **Base légale proposée :** exécution de la convention et de l'engagement du tisseur.
- **Destinataires :** `fondation_coordination`, le référent de l'établissement, le tisseur attribué. Aucune coordonnée échangée directement.
- **Durée :** *À compléter par la Fondation.*

## T5. Liste des élèves mineurs et autorisations parentales

- **Finalité :** inscrire les élèves aux sessions et respecter le choix des familles.
- **Données :** prénom, nom, classe, filière visée, autorisation parentale (oui ou non, année scolaire), accord photos (non par défaut).
- **Jamais collecté :** téléphone de l'élève ou des parents, adresse, adresse électronique, date de naissance. L'import refuse les colonnes de contact.
- **Base légale proposée :** consentement écrit des parents, recueilli chaque année par l'établissement avec le modèle de lettre de la Fondation.
- **Sans autorisation :** l'élève participe et n'est compté que dans l'effectif, sans son nom.
- **Destinataires :** l'établissement, nominativement. Le tisseur voit la classe et l'effectif. La Fondation voit des chiffres agrégés, et le nominatif seulement en cas d'incident, avec trace au journal.
- **Durée :** fin de l'année scolaire, puis un an.

## T6. Émargement

- **Finalité :** savoir qui a assisté aux sessions et compter les jeunes touchés.
- **Données :** session, présence. Mineurs : saisie par l'établissement depuis la feuille de présence, sans QR code. Majeurs : signature par QR code de session.
- **Base légale proposée :** consentement des parents pour les mineurs nommés ; à trancher pour les majeurs.
- **Destinataires :** l'établissement ; la Fondation en chiffres agrégés.
- **Durée :** mineurs, un an puis anonymisé ; étudiants majeurs, trois ans.

## T7. Avis et retours

- **Finalité :** améliorer les sessions et remercier les tisseurs.
- **Données :** avis des jeunes, anonymes dès la saisie, phrase « ce que j'ai appris » jamais reliée à un nom ; retour du tisseur sur la session.
- **Base légale proposée :** consentement, la réponse étant facultative.
- **Destinataires :** synthèse visible par le tisseur et l'établissement à partir de cinq réponses ; `fondation_intervenants` pour la modération.
- **Durée :** chiffres d'ensemble, sans limite tant qu'ils restent anonymes. *À confirmer par le juriste.*

## T8. Relance à trois mois

- **Finalité :** demander aux étudiants majeurs, trois mois après la session, ce qu'ils ont fait de ce qu'ils ont appris.
- **Données :** numéro de téléphone fourni volontairement, réponse.
- **Exclus :** aucun élève mineur n'est relancé.
- **Base légale proposée :** consentement de l'étudiant.
- **Destinataires :** `fondation_impact`. Prestataire d'envoi de SMS : *À compléter par la Fondation.*
- **Durée :** trois ans au plus ; le numéro peut être supprimé dès la relance faite. *À trancher.*

## T9. Mesure d'impact et rapports

- **Finalité :** suivre les indicateurs du programme et rendre compte aux bailleurs.
- **Données :** chiffres d'ensemble uniquement (sessions, jeunes touchés, avis, établissements).
- **Destinataires :** `fondation_impact`, bailleurs pour les rapports publiés.
- **Durée :** chiffres anonymes, sans limite.

## T10. Photos

- **Finalité :** raconter le programme sur les supports de la Fondation.
- **Données :** photos de session.
- **Base légale proposée :** accord séparé des parents pour les mineurs, refusé par défaut ; accord de la personne pour les majeurs et les tisseurs.
- **Destinataires :** équipe de la Fondation ; diffusion publique seulement avec accord.
- **Durée :** *À compléter par la Fondation.*

## T11. Journal des accès et des modifications

- **Finalité :** tracer les modifications des réglages, les décisions et chaque accès nominatif exceptionnel aux données des mineurs.
- **Données :** auteur, date, action, objet. *À compléter par la Fondation : données techniques conservées.*
- **Base légale proposée :** intérêt légitime de protéger les jeunes et la plateforme.
- **Destinataires :** `fondation_admin`.
- **Durée :** *À compléter par la Fondation.*

## Suivi des mises à jour

| Date | Changement | Par |
| --- | --- | --- |
| 27 novembre 2026 | Création du registre, projet | *À compléter par la Fondation* |
