import type { Espace, LienMenu } from "./types";

// Menus repris des barres latérales des maquettes de chaque espace.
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
  universite: [
    { libelle: "Accueil", href: "/universite", icone: "accueil" },
    { libelle: "Mes demandes", href: "/universite/demandes", icone: "demandes" },
    { libelle: "Sessions", href: "/universite/sessions", icone: "agenda" },
    { libelle: "Intervenants", href: "/universite/intervenants", icone: "intervenants" },
    { libelle: "Proposer un profil", href: "/universite/proposer", icone: "plus" },
    { libelle: "Évaluations", href: "/universite/evaluations", icone: "evaluations" },
  ],
  intervenant: [
    { libelle: "Accueil", href: "/intervenant", icone: "accueil" },
    { libelle: "Propositions", href: "/intervenant/propositions", icone: "propositions", pastille: 2 },
    { libelle: "Mes sessions", href: "/intervenant/sessions", icone: "agenda" },
    { libelle: "Mes supports", href: "/intervenant/supports", icone: "supports" },
    { libelle: "Mon profil", href: "/intervenant/profil", icone: "profil" },
  ],
  ecole: [
    { libelle: "Accueil", href: "/ecole", icone: "accueil" },
    { libelle: "Mes élèves", href: "/ecole/eleves", icone: "eleves" },
    { libelle: "Réserver", href: "/ecole/reserver", icone: "recherche" },
    { libelle: "Rendez-vous", href: "/ecole/rendez-vous", icone: "agenda", pastille: 1 },
    { libelle: "Suivi des élèves", href: "/ecole/suivi", icone: "suivi" },
    { libelle: "Profil de l'école", href: "/activer/ecole/profil", icone: "ecole" },
  ],
  bailleur: [
    { libelle: "Accueil", href: "/bailleur", icone: "accueil" },
    { libelle: "Programmes financés", href: "/bailleur/programmes", icone: "impact" },
    { libelle: "Mes demandes", href: "/bailleur/demandes", icone: "demandes" },
    { libelle: "Rapports", href: "/bailleur/rapports", icone: "telecharger" },
  ],
  entreprise: [
    { libelle: "Accueil", href: "/entreprise", icone: "accueil" },
    { libelle: "Collaborateurs", href: "/entreprise#collaborateurs", icone: "intervenants" },
    { libelle: "Proposer un profil", href: "/entreprise/proposer", icone: "plus" },
    { libelle: "Notre impact", href: "/entreprise#impact", icone: "impact" },
  ],
};

// Pages du menu sans maquette dédiée (Aide, Paramètres) : affichées par EcranAVenir.
export const maquettes: Record<string, string> = {};
