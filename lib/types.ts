import type { IconName } from "@/components/icons";

export type Espace = "fondation" | "etablissement" | "intervenant" | "bailleur" | "entreprise";

export type Role =
  | "fondation_admin"
  | "fondation_coordination"
  | "fondation_intervenants"
  | "fondation_impact"
  | "etablissement"
  | "intervenant"
  | "bailleur"
  | "entreprise";

export type Utilisateur = {
  prenom: string;
  nom: string;
  initiales: string;
  fonction: string;
  role: Role;
  photo?: string;
};

export type Compteur = "aTraiter" | "aValider" | "alertes" | "propositions" | "aConfirmerEtab";

export type LienMenu = {
  libelle: string;
  href: string;
  icone: IconName;
  /** Compteur calculé depuis le monde de la démo */
  compteur?: Compteur;
  /** Routes supplémentaires où l'entrée reste allumée (onglets) */
  actifSur?: string[];
  /** Entrée du menu Fondation, pour le filtrage par rôle */
  entree?: import("./roles").EntreeFondation;
  /** Présente dans la barre du bas sur mobile */
  mobile?: boolean;
  /** Fonction en bêta, masquée en production */
  beta?: boolean;
  /** Espace établissement : entrée réservée aux collèges et lycées (« scolaire ») ou à l'enseignement supérieur */
  pour?: "scolaire" | "superieur";
};

export type Statut = "alerte" | "doux" | "ok";

export type Intervenant = {
  id: string;
  prenom: string;
  nom: string;
  nomCourt: string;
  metier: string;
  photo: string;
  disponibilite: string;
};
