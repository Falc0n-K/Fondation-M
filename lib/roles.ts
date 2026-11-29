// Rôles de l'équipe Fondation et matrice de droits (proposition du 26 novembre 2026).
import type { RoleFondation } from "@/lib/demo/monde";

export type EntreeFondation = "accueil" | "demandes" | "agenda" | "reseau" | "impact" | "partenaires" | "reglages";
export type Niveau = "complet" | "lecture" | "evaluations" | null;

export const ROLES: { code: RoleFondation; nom: string; mission: string }[] = [
  {
    code: "fondation_admin",
    nom: "Direction et administration",
    mission: "Équipe, rôles, paramètres, validation des établissements, vue complète.",
  },
  {
    code: "fondation_coordination",
    nom: "Coordination des sessions",
    mission: "Demandes, agenda, alertes, proposition et réaffectation des tisseurs.",
  },
  {
    code: "fondation_intervenants",
    nom: "Réseau des tisseurs",
    mission: "Candidatures, validation et suivi des tisseurs, modération des avis.",
  },
  {
    code: "fondation_impact",
    nom: "Impact et partenariats",
    mission: "Indicateurs, évaluations, rapports, relation avec les partenaires.",
  },
];

export const nomRole = (r: RoleFondation) => ROLES.find((x) => x.code === r)?.nom ?? r;

export const ENTREES: { code: EntreeFondation; libelle: string }[] = [
  { code: "accueil", libelle: "Accueil" },
  { code: "demandes", libelle: "Demandes" },
  { code: "agenda", libelle: "Agenda" },
  { code: "reseau", libelle: "Réseau" },
  { code: "impact", libelle: "Impact" },
  { code: "partenaires", libelle: "Partenaires (bêta)" },
  { code: "reglages", libelle: "Réglages" },
];

export const DROITS: Record<RoleFondation, Record<EntreeFondation, Niveau>> = {
  fondation_admin: {
    accueil: "complet", demandes: "complet", agenda: "complet", reseau: "complet",
    impact: "complet", partenaires: "complet", reglages: "complet",
  },
  fondation_coordination: {
    accueil: "complet", demandes: "complet", agenda: "complet", reseau: "lecture",
    impact: null, partenaires: null, reglages: null,
  },
  fondation_intervenants: {
    accueil: "complet", demandes: null, agenda: "lecture", reseau: "complet",
    impact: "evaluations", partenaires: null, reglages: null,
  },
  fondation_impact: {
    accueil: "complet", demandes: null, agenda: null, reseau: null,
    impact: "complet", partenaires: "complet", reglages: null,
  },
};

export const libelleNiveau: Record<Exclude<Niveau, null>, string> = {
  complet: "Complet",
  lecture: "Lecture",
  evaluations: "Évaluations seulement",
};

export const peutModifier = (role: RoleFondation, entree: EntreeFondation) => DROITS[role][entree] === "complet";
export const peutVoir = (role: RoleFondation, entree: EntreeFondation) => DROITS[role][entree] !== null;
