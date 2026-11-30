# Index des écrans

> Mise à jour du 27 novembre (lots A et B) : routes par identifiant (`/fondation/demandes/[id]`, `/fondation/intervenants/[id]`, `/fondation/etablissements/[id]`, `/universite/demandes/[id]`, `/ecole/sessions/[id]`), demande en 2 étapes (université et école), QR unique, nouvelles pages sans maquette : mot de passe oublié, fiche établissement, journal, notifications de l'école, liste complète des demandes université. Les écrans fusionnés ou remplacés sont marqués « fusionné » ci-dessous.
>
> Mise à jour du 30 novembre : les écrans `universite__` et `ecole__` vivent dans un seul espace Établissement (`/etablissement`, Mme Lemare, Groupe ISM), qui s'adapte au type d'établissement ; les anciennes adresses redirigent. L'assistant (AssistantFondation, AssistantUniv) est un panneau ouvert depuis la barre du haut ; les notifications s'ouvrent sous la cloche ; l'accueil du bailleur est celui du mécène M. Diaw.
>
> Mise à jour du 28 novembre : nouvelles pages sans maquette : aide et paramètres personnels de chaque espace (`/<espace>/aide`, `/<espace>/parametres`), modèles de messages (`/fondation/administration/modeles`), documents de conformité (`/documents`, `/documents/lettre-parents`, `/documents/charte`, `/documents/convention`), pages d'erreur et de chargement. L'agenda de la Fondation passe en vues jour, semaine et mois.

102 écrans, regroupés par onglet de la maquette. Chaque ligne renvoie à la maquette HTML et à sa capture.

## Fondation

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Tableau de bord de la coordination | [Minimal.dc.html](../design/maquettes/Minimal.dc.html) | [voir](../design/screens/fondation__Minimal.jpg) | 1440×1020 | fait |
| File des demandes | [Demandes.dc.html](../design/maquettes/Demandes.dc.html) | [voir](../design/screens/fondation__Demandes.jpg) | 1440×980 | fait |
| Détail d'une demande | [DemandeDetail.dc.html](../design/maquettes/DemandeDetail.dc.html) | [voir](../design/screens/fondation__DemandeDetail.jpg) | 1440×1180 | fait |
| Fondation : proposer un intervenant (carte) | [DemandeProposer.dc.html](../design/maquettes/DemandeProposer.dc.html) | [voir](../design/screens/fondation__DemandeProposer.jpg) | 1440×900 | fait |
| Intervenants | [Intervenants.dc.html](../design/maquettes/Intervenants.dc.html) | [voir](../design/screens/fondation__Intervenants.jpg) | 1440×900 | fait |
| Fiche d'un intervenant (candidature) | [IntervenantFiche.dc.html](../design/maquettes/IntervenantFiche.dc.html) | [voir](../design/screens/fondation__IntervenantFiche.jpg) | 1440×920 | fait |
| Universités | [Universites.dc.html](../design/maquettes/Universites.dc.html) | [voir](../design/screens/fondation__Universites.jpg) | 1440×900 | fait |
| Fondation : agenda des sessions | [Sessions.dc.html](../design/maquettes/Sessions.dc.html) | [voir](../design/screens/fondation__Sessions.jpg) | 1440×920 | fait |
| Évaluations | [Evaluations.dc.html](../design/maquettes/Evaluations.dc.html) | [voir](../design/screens/fondation__Evaluations.jpg) | 1440×900 | fait |
| Fondation : impact et indicateurs | [Impact.dc.html](../design/maquettes/Impact.dc.html) | [voir](../design/screens/fondation__Impact.jpg) | 1440×1820 | fait |
| Équipe et rôles | [Equipe.dc.html](../design/maquettes/Equipe.dc.html) | [voir](../design/screens/fondation__Equipe.jpg) | 1440×1040 | fait |
| Membre de la Fondation : accepter l'invitation | [OnbFondation.dc.html](../design/maquettes/OnbFondation.dc.html) | [voir](../design/screens/fondation__OnbFondation.jpg) | 1440×900 | fait |
| Fondation : bailleurs et demandes (bêta) | [FondationBailleurs.dc.html](../design/maquettes/FondationBailleurs.dc.html) | [voir](../design/screens/fondation__FondationBailleurs.jpg) | 1440×900 | fait |
| Fondation : créer une session | [SessionNouvelle.dc.html](../design/maquettes/SessionNouvelle.dc.html) | [voir](../design/screens/fondation__SessionNouvelle.jpg) | 1440×1500 | fait |
| Fondation : notifications | [NotifFondation.dc.html](../design/maquettes/NotifFondation.dc.html) | [voir](../design/screens/fondation__NotifFondation.jpg) | 1440×1100 | fait |
| Fondation : administration, utilisateurs | [AdminUtilisateurs.dc.html](../design/maquettes/AdminUtilisateurs.dc.html) | [voir](../design/screens/fondation__AdminUtilisateurs.jpg) | 1440×1160 | fait |
| Fondation : administration, paramètres | [AdminParametres.dc.html](../design/maquettes/AdminParametres.dc.html) | [voir](../design/screens/fondation__AdminParametres.jpg) | 1440×1160 | fait |
| Fondation : assistant | [AssistantFondation.dc.html](../design/maquettes/AssistantFondation.dc.html) | [voir](../design/screens/fondation__AssistantFondation.jpg) | 1440×940 | fait |
| Fondation : inviter un établissement | [InviterEcole.dc.html](../design/maquettes/InviterEcole.dc.html) | [voir](../design/screens/fondation__InviterEcole.jpg) | 1440×920 | fait |
| Fondation : administration, validations | [AdminValidations.dc.html](../design/maquettes/AdminValidations.dc.html) | [voir](../design/screens/fondation__AdminValidations.jpg) | 1440×900 | fait |
| Fondation : alertes de supervision | [Alertes.dc.html](../design/maquettes/Alertes.dc.html) | [voir](../design/screens/fondation__Alertes.jpg) | 1440×900 | fait |
| Fondation : générer et publier un rapport | [RapportGenerer.dc.html](../design/maquettes/RapportGenerer.dc.html) | [voir](../design/screens/fondation__RapportGenerer.jpg) | 1440×1200 | fait |

## Université

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Demande, étape 1 : le besoin (fusionné, 2 étapes) | [Demande.dc.html](../design/maquettes/Demande.dc.html) | [voir](../design/screens/universite__Demande.jpg) | 1440×1140 | fait |
| Accueil de l'université | [UnivAccueil.dc.html](../design/maquettes/UnivAccueil.dc.html) | [voir](../design/screens/universite__UnivAccueil.jpg) | 1440×900 | fait |
| Mes demandes (état vide) | [UnivDemandesVide.dc.html](../design/maquettes/UnivDemandesVide.dc.html) | [voir](../design/screens/universite__UnivDemandesVide.jpg) | 1440×900 | fait |
| Demande : votre université (fusionné, vient du compte) | [UnivDemande1.dc.html](../design/maquettes/UnivDemande1.dc.html) | [voir](../design/screens/universite__UnivDemande1.jpg) | 1440×900 | fait |
| Demande, étape 2 : le tisseur et l'envoi (fusionné) | [UnivDemande3.dc.html](../design/maquettes/UnivDemande3.dc.html) | [voir](../design/screens/universite__UnivDemande3.jpg) | 1440×980 | fait |
| Demande : envoi (fusionné dans l'étape 2) | [UnivDemande4.dc.html](../design/maquettes/UnivDemande4.dc.html) | [voir](../design/screens/universite__UnivDemande4.jpg) | 1440×900 | fait |
| Demande envoyée | [UnivConfirmation.dc.html](../design/maquettes/UnivConfirmation.dc.html) | [voir](../design/screens/universite__UnivConfirmation.jpg) | 1440×900 | fait |
| Catalogue des intervenants | [UnivCatalogue.dc.html](../design/maquettes/UnivCatalogue.dc.html) | [voir](../design/screens/universite__UnivCatalogue.jpg) | 1440×900 | fait |
| Suivi d'une demande | [UnivDemandeDetail.dc.html](../design/maquettes/UnivDemandeDetail.dc.html) | [voir](../design/screens/universite__UnivDemandeDetail.jpg) | 1440×900 | fait |
| QR code à projeter | [UnivQR.dc.html](../design/maquettes/UnivQR.dc.html) | [voir](../design/screens/universite__UnivQR.jpg) | 1440×900 | fait |
| Bilan d'une session | [UnivBilan.dc.html](../design/maquettes/UnivBilan.dc.html) | [voir](../design/screens/universite__UnivBilan.jpg) | 1440×900 | fait |
| Feuille de présence (mobile) | [UnivPresence.dc.html](../design/maquettes/UnivPresence.dc.html) | [voir](../design/screens/universite__UnivPresence.jpg) | 390×844 | fait |
| Université : notifications | [NotifUniv.dc.html](../design/maquettes/NotifUniv.dc.html) | [voir](../design/screens/universite__NotifUniv.jpg) | 1440×900 | fait |
| Université : assistant | [AssistantUniv.dc.html](../design/maquettes/AssistantUniv.dc.html) | [voir](../design/screens/universite__AssistantUniv.jpg) | 1440×900 | fait |
| Université : proposer un intervenant | [ProposerIntervenant.dc.html](../design/maquettes/ProposerIntervenant.dc.html) | [voir](../design/screens/universite__ProposerIntervenant.jpg) | 1440×1160 | fait |
| Université : émargement sur place | [UnivEmargement.dc.html](../design/maquettes/UnivEmargement.dc.html) | [voir](../design/screens/universite__UnivEmargement.jpg) | 1440×900 | fait |
| Université : lien de la session pour les étudiants | [UnivLienSession.dc.html](../design/maquettes/UnivLienSession.dc.html) | [voir](../design/screens/universite__UnivLienSession.jpg) | 1440×1060 | fait |

## Intervenant

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Accueil de l'intervenant | [IntAccueil.dc.html](../design/maquettes/IntAccueil.dc.html) | [voir](../design/screens/intervenant__IntAccueil.jpg) | 1440×900 | fait |
| Répondre à une proposition | [IntProposition.dc.html](../design/maquettes/IntProposition.dc.html) | [voir](../design/screens/intervenant__IntProposition.jpg) | 1440×900 | fait |
| Proposer une intervention | [IntProposer.dc.html](../design/maquettes/IntProposer.dc.html) | [voir](../design/screens/intervenant__IntProposer.jpg) | 1440×920 | fait |
| Mes sessions | [IntSessions.dc.html](../design/maquettes/IntSessions.dc.html) | [voir](../design/screens/intervenant__IntSessions.jpg) | 1440×900 | fait |
| Mon profil | [IntProfil.dc.html](../design/maquettes/IntProfil.dc.html) | [voir](../design/screens/intervenant__IntProfil.jpg) | 1440×900 | fait |
| Accueil intervenant (mobile) | [IntMobile.dc.html](../design/maquettes/IntMobile.dc.html) | [voir](../design/screens/intervenant__IntMobile.jpg) | 390×844 | fait |
| Intervenant : notifications | [NotifInt.dc.html](../design/maquettes/NotifInt.dc.html) | [voir](../design/screens/intervenant__NotifInt.jpg) | 1440×900 | fait |
| Intervenant : préparer la session et déposer un support | [IntSupport.dc.html](../design/maquettes/IntSupport.dc.html) | [voir](../design/screens/intervenant__IntSupport.jpg) | 1440×900 | fait |
| Intervenant : partager mon impact | [IntPartager.dc.html](../design/maquettes/IntPartager.dc.html) | [voir](../design/screens/intervenant__IntPartager.jpg) | 1440×980 | fait |

## École (Mme Lemare)

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| École : accueil de la référente | [EcoleAccueil.dc.html](../design/maquettes/EcoleAccueil.dc.html) | [voir](../design/screens/ecole__EcoleAccueil.jpg) | 1440×1180 | fait |
| École : mes élèves | [EcoleEleves.dc.html](../design/maquettes/EcoleEleves.dc.html) | [voir](../design/screens/ecole__EcoleEleves.jpg) | 1440×900 | fait |
| École : importer des élèves (CSV) | [EcoleImport.dc.html](../design/maquettes/EcoleImport.dc.html) | [voir](../design/screens/ecole__EcoleImport.jpg) | 1440×900 | fait |
| École : réserver un rendez-vous | [EcoleReserver.dc.html](../design/maquettes/EcoleReserver.dc.html) | [voir](../design/screens/ecole__EcoleReserver.jpg) | 1440×900 | fait |
| École : choisir les élèves et confirmer (fusionné dans la demande en 2 étapes) | [EcoleReserver2.dc.html](../design/maquettes/EcoleReserver2.dc.html) | [voir](../design/screens/ecole__EcoleReserver2.jpg) | 1440×900 | fait |
| École : rendez-vous et convocations | [EcoleRendezVous.dc.html](../design/maquettes/EcoleRendezVous.dc.html) | [voir](../design/screens/ecole__EcoleRendezVous.jpg) | 1440×900 | fait |
| École : annuler ou reprogrammer (fenêtre motivée dans Sessions) | [EcoleAnnuler.dc.html](../design/maquettes/EcoleAnnuler.dc.html) | [voir](../design/screens/ecole__EcoleAnnuler.jpg) | 1440×900 | fait |
| École : suivi d'un élève | [EcoleSuiviEleve.dc.html](../design/maquettes/EcoleSuiviEleve.dc.html) | [voir](../design/screens/ecole__EcoleSuiviEleve.jpg) | 1440×900 | fait |

## Étudiant (mobile)

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Étudiant : noter l'intervenant (mobile) | [Evaluation.dc.html](../design/maquettes/Evaluation.dc.html) | [voir](../design/screens/etudiant__Evaluation.jpg) | 390×844 | fait |
| Merci (après l'avis) | [EtuMerci.dc.html](../design/maquettes/EtuMerci.dc.html) | [voir](../design/screens/etudiant__EtuMerci.jpg) | 390×844 | fait |
| Lien d'évaluation fermé | [EtuFerme.dc.html](../design/maquettes/EtuFerme.dc.html) | [voir](../design/screens/etudiant__EtuFerme.jpg) | 390×844 | fait |
| Étudiant : émargement (mobile) | [EtuEmargement.dc.html](../design/maquettes/EtuEmargement.dc.html) | [voir](../design/screens/etudiant__EtuEmargement.jpg) | 390×844 | fait |
| Étudiant : présence confirmée (mobile) | [EtuEmargementOk.dc.html](../design/maquettes/EtuEmargementOk.dc.html) | [voir](../design/screens/etudiant__EtuEmargementOk.jpg) | 390×844 | fait |
| Étudiant : ce que j'ai appris (mobile) | [Evaluation2.dc.html](../design/maquettes/Evaluation2.dc.html) | [voir](../design/screens/etudiant__Evaluation2.jpg) | 390×844 | fait |
| Étudiant : page de la session (mobile) | [EtuSession.dc.html](../design/maquettes/EtuSession.dc.html) | [voir](../design/screens/etudiant__EtuSession.jpg) | 390×844 | fait |

## Inscription et onboarding

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Connexion | [Connexion.dc.html](../design/maquettes/Connexion.dc.html) | [voir](../design/screens/onboarding__Connexion.jpg) | 1440×900 | fait |
| Bailleur : invitation et premier accès (bêta) | [OnbBailleur.dc.html](../design/maquettes/OnbBailleur.dc.html) | [voir](../design/screens/onboarding__OnbBailleur.jpg) | 1440×900 | fait |
| Intervenant : premiers pas (mobile) | [OnbIntMobile.dc.html](../design/maquettes/OnbIntMobile.dc.html) | [voir](../design/screens/onboarding__OnbIntMobile.jpg) | 390×844 | fait |
| Inscription : choisir son profil | [InscChoix.dc.html](../design/maquettes/InscChoix.dc.html) | [voir](../design/screens/onboarding__InscChoix.jpg) | 1440×900 | fait |
| Université 1/5 : établissement | [InscUniv1.dc.html](../design/maquettes/InscUniv1.dc.html) | [voir](../design/screens/onboarding__InscUniv1.jpg) | 1440×900 | fait |
| Université 2/5 : référent | [InscUniv2.dc.html](../design/maquettes/InscUniv2.dc.html) | [voir](../design/screens/onboarding__InscUniv2.jpg) | 1440×900 | fait |
| Université 3/5 : justificatif | [InscUniv3.dc.html](../design/maquettes/InscUniv3.dc.html) | [voir](../design/screens/onboarding__InscUniv3.jpg) | 1440×900 | fait |
| Université 4/5 : validation | [InscUniv4.dc.html](../design/maquettes/InscUniv4.dc.html) | [voir](../design/screens/onboarding__InscUniv4.jpg) | 1440×900 | fait |
| Université 5/5 : premiers pas | [InscUniv5.dc.html](../design/maquettes/InscUniv5.dc.html) | [voir](../design/screens/onboarding__InscUniv5.jpg) | 1440×900 | fait |
| Intervenant 1/5 : compte | [InscInt1.dc.html](../design/maquettes/InscInt1.dc.html) | [voir](../design/screens/onboarding__InscInt1.jpg) | 1440×900 | fait |
| Intervenant 2/5 : parcours | [InscInt2.dc.html](../design/maquettes/InscInt2.dc.html) | [voir](../design/screens/onboarding__InscInt2.jpg) | 1440×900 | fait |
| Intervenant 3/5 : engagement | [InscInt3.dc.html](../design/maquettes/InscInt3.dc.html) | [voir](../design/screens/onboarding__InscInt3.jpg) | 1440×900 | fait |
| Intervenant 4/5 : validation | [InscInt4.dc.html](../design/maquettes/InscInt4.dc.html) | [voir](../design/screens/onboarding__InscInt4.jpg) | 1440×900 | fait |
| Intervenant 5/5 : premiers pas | [InscInt5.dc.html](../design/maquettes/InscInt5.dc.html) | [voir](../design/screens/onboarding__InscInt5.jpg) | 1440×900 | fait |
| École : activer son compte 1/3 | [EcoleActiv1.dc.html](../design/maquettes/EcoleActiv1.dc.html) | [voir](../design/screens/onboarding__EcoleActiv1.jpg) | 1440×900 | fait |
| École : activer son compte 2/3, profil de l'école | [EcoleActiv2.dc.html](../design/maquettes/EcoleActiv2.dc.html) | [voir](../design/screens/onboarding__EcoleActiv2.jpg) | 1440×900 | fait |
| École : activer son compte 3/3, validation | [EcoleActiv3.dc.html](../design/maquettes/EcoleActiv3.dc.html) | [voir](../design/screens/onboarding__EcoleActiv3.jpg) | 1440×900 | fait |

## Bêta : bailleurs

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Bailleur : tableau de bord | [BailleurAccueil.dc.html](../design/maquettes/BailleurAccueil.dc.html) | [voir](../design/screens/beta__BailleurAccueil.jpg) | 1440×900 | fait |
| Bailleur : détail d'un programme | [BailleurProgramme.dc.html](../design/maquettes/BailleurProgramme.dc.html) | [voir](../design/screens/beta__BailleurProgramme.jpg) | 1440×960 | fait |
| Bailleur : mes demandes | [BailleurDemandes.dc.html](../design/maquettes/BailleurDemandes.dc.html) | [voir](../design/screens/beta__BailleurDemandes.jpg) | 1440×900 | fait |
| Bailleur : nouvelle demande | [BailleurNouvelle.dc.html](../design/maquettes/BailleurNouvelle.dc.html) | [voir](../design/screens/beta__BailleurNouvelle.jpg) | 1440×960 | fait |
| Bailleur : rapports | [BailleurRapports.dc.html](../design/maquettes/BailleurRapports.dc.html) | [voir](../design/screens/beta__BailleurRapports.jpg) | 1440×900 | fait |

## Bêta : entreprises

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Entreprise (bêta) : proposer un collaborateur | [EntrepriseProposer.dc.html](../design/maquettes/EntrepriseProposer.dc.html) | [voir](../design/screens/entreprise__EntrepriseProposer.jpg) | 1440×1160 | fait |
| Entreprise (bêta) : accueil | [EntrepriseAccueil.dc.html](../design/maquettes/EntrepriseAccueil.dc.html) | [voir](../design/screens/entreprise__EntrepriseAccueil.jpg) | 1440×1020 | fait |

## Site vitrine

| Écran | Fichier | Capture | Taille | Statut |
| --- | --- | --- | --- | --- |
| Site : accueil | [SiteAccueil.dc.html](../design/maquettes/SiteAccueil.dc.html) | [voir](../design/screens/site__SiteAccueil.jpg) | 1440×8520 | fait |
| Site : la Fondation | [SiteFondation.dc.html](../design/maquettes/SiteFondation.dc.html) | [voir](../design/screens/site__SiteFondation.jpg) | 1440×6720 | fait |
| Site : universités | [SiteUniversites.dc.html](../design/maquettes/SiteUniversites.dc.html) | [voir](../design/screens/site__SiteUniversites.jpg) | 1440×4920 | fait |
| Site : devenir tisseur de destins | [SiteIntervenant.dc.html](../design/maquettes/SiteIntervenant.dc.html) | [voir](../design/screens/site__SiteIntervenant.jpg) | 1440×4920 | fait |
| Site : soutenir | [SiteSoutenir.dc.html](../design/maquettes/SiteSoutenir.dc.html) | [voir](../design/screens/site__SiteSoutenir.jpg) | 1440×4020 | fait |
| Site : récits et actualités | [SiteActualites.dc.html](../design/maquettes/SiteActualites.dc.html) | [voir](../design/screens/site__SiteActualites.jpg) | 1440×3120 | fait |
| Site : article | [SiteArticle.dc.html](../design/maquettes/SiteArticle.dc.html) | [voir](../design/screens/site__SiteArticle.jpg) | 1440×3120 | fait |
| Site : questions fréquentes | [SiteFaq.dc.html](../design/maquettes/SiteFaq.dc.html) | [voir](../design/screens/site__SiteFaq.jpg) | 1440×2220 | fait |
| Site : contact | [SiteContact.dc.html](../design/maquettes/SiteContact.dc.html) | [voir](../design/screens/site__SiteContact.jpg) | 1440×2220 | fait |
| Site : contact envoyé | [SiteContactMerci.dc.html](../design/maquettes/SiteContactMerci.dc.html) | [voir](../design/screens/site__SiteContactMerci.jpg) | 1440×2220 | fait |
| Site : mentions légales et confidentialité | [SiteLegal.dc.html](../design/maquettes/SiteLegal.dc.html) | [voir](../design/screens/site__SiteLegal.jpg) | 1440×2220 | fait |
| Site : accueil (mobile) | [SiteAccueilMobile.dc.html](../design/maquettes/SiteAccueilMobile.dc.html) | [voir](../design/screens/site__SiteAccueilMobile.jpg) | 390×7272 | fait |
| Site : la Fondation (mobile) | [SiteFondationMobile.dc.html](../design/maquettes/SiteFondationMobile.dc.html) | [voir](../design/screens/site__SiteFondationMobile.jpg) | 390×4740 | fait |
| Site : devenir tisseur (mobile) | [SiteIntervenantMobile.dc.html](../design/maquettes/SiteIntervenantMobile.dc.html) | [voir](../design/screens/site__SiteIntervenantMobile.jpg) | 390×3052 | fait |
| Site : contact (mobile) | [SiteContactMobile.dc.html](../design/maquettes/SiteContactMobile.dc.html) | [voir](../design/screens/site__SiteContactMobile.jpg) | 390×2208 | fait |
