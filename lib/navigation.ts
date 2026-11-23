import type { Espace, LienMenu } from "./types";

// Menus repris des maquettes Minimal.dc.html (Fondation) et EcoleAccueil.dc.html (École).
export const menus: Record<Espace, LienMenu[]> = {
  fondation: [
    { libelle: "Accueil", href: "/fondation", icone: "accueil" },
    { libelle: "Demandes", href: "/fondation/demandes", icone: "demandes", pastille: 7 },
    { libelle: "Agenda", href: "/fondation/agenda", icone: "agenda" },
    { libelle: "Alertes", href: "/fondation/alertes", icone: "alertes", pastille: 3 },
    { libelle: "Intervenants", href: "/fondation/intervenants", icone: "intervenants", pastille: 4 },
    { libelle: "Établissements", href: "/fondation/etablissements", icone: "etablissements" },
    { libelle: "Évaluations", href: "/fondation/evaluations", icone: "evaluations" },
    { libelle: "Impact", href: "/fondation/impact", icone: "impact" },
    { libelle: "Rapports", href: "/fondation/rapports", icone: "rapports" },
    { libelle: "Équipe et rôles", href: "/fondation/equipe", icone: "equipe" },
    { libelle: "Bailleurs", href: "/fondation/bailleurs", icone: "bailleurs" },
    { libelle: "Administration", href: "/fondation/administration", icone: "administration" },
  ],
  ecole: [
    { libelle: "Accueil", href: "/ecole", icone: "accueil" },
    { libelle: "Mes élèves", href: "/ecole/eleves", icone: "eleves" },
    { libelle: "Réserver", href: "/ecole/reserver", icone: "recherche" },
    { libelle: "Rendez-vous", href: "/ecole/rendez-vous", icone: "agenda", pastille: 1 },
    { libelle: "Suivi des élèves", href: "/ecole/suivi", icone: "suivi" },
    { libelle: "Profil de l'école", href: "/ecole/profil", icone: "ecole" },
  ],
};

// Écran de maquette correspondant à chaque route pas encore développée.
export const maquettes: Record<string, string> = {
  "/fondation/demandes": "fondation__Demandes",
  "/fondation/agenda": "fondation__Sessions",
  "/fondation/alertes": "fondation__Alertes",
  "/fondation/intervenants": "fondation__Intervenants",
  "/fondation/etablissements": "fondation__Universites",
  "/fondation/evaluations": "fondation__Evaluations",
  "/fondation/impact": "fondation__Impact",
  "/fondation/rapports": "fondation__RapportGenerer",
  "/fondation/equipe": "fondation__Equipe",
  "/fondation/bailleurs": "fondation__FondationBailleurs",
  "/fondation/administration": "fondation__AdminUtilisateurs",
  "/ecole/eleves": "ecole__EcoleEleves",
  "/ecole/reserver": "ecole__EcoleReserver",
  "/ecole/rendez-vous": "ecole__EcoleRendezVous",
  "/ecole/suivi": "ecole__EcoleSuiviEleve",
  "/ecole/profil": "onboarding__EcoleActiv3",
};
