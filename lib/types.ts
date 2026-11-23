import type { IconName } from "@/components/icons";

export type Espace = "fondation" | "universite" | "intervenant" | "ecole" | "bailleur" | "entreprise";

export type Role =
  | "fondation_admin"
  | "fondation_coordination"
  | "fondation_intervenants"
  | "fondation_impact"
  | "universite"
  | "ecole"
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

export type LienMenu = {
  libelle: string;
  href: string;
  icone: IconName;
  pastille?: number;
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
