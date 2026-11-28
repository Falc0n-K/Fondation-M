import type { EntreeFondation } from "./roles";
import type { Espace, LienMenu } from "./types";

// Menus des espaces connectés. Les compteurs sont calculés depuis le monde de la démo
// (clé `compteur`), jamais saisis à la main. `actifSur` : routes où l'entrée reste allumée.
export const menus: Record<Espace, LienMenu[]> = {
  fondation: [
    { libelle: "Accueil", href: "/fondation", icone: "accueil", entree: "accueil", mobile: true },
    {
      libelle: "Demandes", href: "/fondation/demandes", icone: "demandes", entree: "demandes", compteur: "aTraiter",
      actifSur: ["/fondation/demandes", "/fondation/alertes"], mobile: true,
    },
    { libelle: "Agenda", href: "/fondation/agenda", icone: "agenda", entree: "agenda", mobile: true },
    {
      libelle: "Réseau", href: "/fondation/intervenants", icone: "intervenants", entree: "reseau", compteur: "aValider",
      actifSur: ["/fondation/intervenants", "/fondation/etablissements", "/fondation/reseau", "/fondation/administration/validations"],
      mobile: true,
    },
    {
      libelle: "Impact", href: "/fondation/impact", icone: "impact", entree: "impact",
      actifSur: ["/fondation/impact", "/fondation/evaluations", "/fondation/rapports"],
    },
    { libelle: "Partenaires", href: "/fondation/bailleurs", icone: "bailleurs", entree: "partenaires", beta: true },
    {
      libelle: "Réglages", href: "/fondation/equipe", icone: "parametres", entree: "reglages",
      actifSur: ["/fondation/equipe", "/fondation/administration", "/fondation/journal"],
    },
  ],
  universite: [
    { libelle: "Accueil", href: "/universite", icone: "accueil", mobile: true },
    { libelle: "Mes demandes", href: "/universite/demandes", icone: "demandes", compteur: "aConfirmerUniv", mobile: true },
    { libelle: "Sessions", href: "/universite/sessions", icone: "agenda", mobile: true },
    { libelle: "Tisseurs", href: "/universite/intervenants", icone: "intervenants", mobile: true },
    { libelle: "Proposer un profil", href: "/universite/proposer", icone: "plus" },
    { libelle: "Évaluations", href: "/universite/evaluations", icone: "evaluations" },
  ],
  intervenant: [
    { libelle: "Accueil", href: "/intervenant", icone: "accueil", mobile: true },
    { libelle: "Propositions", href: "/intervenant/propositions", icone: "propositions", compteur: "propositions", mobile: true },
    { libelle: "Mes sessions", href: "/intervenant/sessions", icone: "agenda", mobile: true },
    { libelle: "Mes supports", href: "/intervenant/supports", icone: "supports" },
    { libelle: "Mon impact", href: "/intervenant/partager", icone: "impact" },
    { libelle: "Mon profil", href: "/intervenant/profil", icone: "profil", mobile: true },
  ],
  ecole: [
    { libelle: "Accueil", href: "/ecole", icone: "accueil", mobile: true },
    { libelle: "Mes élèves", href: "/ecole/eleves", icone: "eleves", mobile: true },
    { libelle: "Demander", href: "/ecole/demander", icone: "recherche", mobile: true },
    { libelle: "Sessions", href: "/ecole/sessions", icone: "agenda", compteur: "sessionsEcole", mobile: true },
    { libelle: "Suivi des élèves", href: "/ecole/suivi", icone: "suivi" },
  ],
  bailleur: [
    { libelle: "Accueil", href: "/bailleur", icone: "accueil", mobile: true },
    { libelle: "Programmes financés", href: "/bailleur/programmes", icone: "impact", mobile: true },
    { libelle: "Mes demandes", href: "/bailleur/demandes", icone: "demandes", mobile: true },
    { libelle: "Rapports", href: "/bailleur/rapports", icone: "telecharger", mobile: true },
  ],
  entreprise: [
    { libelle: "Accueil", href: "/entreprise", icone: "accueil", mobile: true },
    { libelle: "Proposer un profil", href: "/entreprise/proposer", icone: "plus", mobile: true },
  ],
};

// Pages existantes de l'assistant et des notifications : la barre du haut ne montre que celles-là.
export const assistant: Partial<Record<Espace, string>> = {
  fondation: "/fondation/assistant",
  universite: "/universite/assistant",
};
export const notificationsPage: Partial<Record<Espace, string>> = {
  fondation: "/fondation/notifications",
  universite: "/universite/notifications",
  intervenant: "/intervenant/notifications",
  ecole: "/ecole/notifications",
};

// Aide et paramètres personnels, en bas du menu latéral et dans le tiroir « Plus » mobile.
export const pagesCompte: Partial<Record<Espace, { aide: string; parametres: string }>> = {
  fondation: { aide: "/fondation/aide", parametres: "/fondation/parametres" },
  universite: { aide: "/universite/aide", parametres: "/universite/parametres" },
  intervenant: { aide: "/intervenant/aide", parametres: "/intervenant/parametres" },
  ecole: { aide: "/ecole/aide", parametres: "/ecole/parametres" },
};

// Onglets des entrées regroupées de la Fondation.
export type Onglet = { libelle: string; href: string; compteur?: LienMenu["compteur"]; actifSur?: string[]; niveauMin?: "evaluations" };

export const onglets: Record<"demandes" | "reseau" | "impact" | "reglages", { entree: EntreeFondation; liste: Onglet[] }> = {
  demandes: {
    entree: "demandes",
    liste: [
      { libelle: "File", href: "/fondation/demandes", compteur: "aTraiter" },
      { libelle: "Alertes", href: "/fondation/alertes", compteur: "alertes" },
    ],
  },
  reseau: {
    entree: "reseau",
    liste: [
      { libelle: "Intervenants", href: "/fondation/intervenants" },
      { libelle: "Établissements", href: "/fondation/etablissements" },
      { libelle: "Validations", href: "/fondation/reseau/validations", compteur: "aValider", actifSur: ["/fondation/administration/validations"] },
    ],
  },
  impact: {
    entree: "impact",
    liste: [
      { libelle: "Indicateurs", href: "/fondation/impact" },
      { libelle: "Évaluations", href: "/fondation/evaluations", niveauMin: "evaluations" },
      { libelle: "Rapports", href: "/fondation/rapports" },
    ],
  },
  reglages: {
    entree: "reglages",
    liste: [
      { libelle: "Équipe et rôles", href: "/fondation/equipe" },
      { libelle: "Administration", href: "/fondation/administration" },
      { libelle: "Paramètres", href: "/fondation/administration/parametres" },
      { libelle: "Modèles de messages", href: "/fondation/administration/modeles" },
      { libelle: "Journal", href: "/fondation/journal" },
    ],
  },
};

/** L'entrée active est celle dont un préfixe correspond le plus longuement au chemin. */
export function hrefActif(liens: { href: string; actifSur?: string[] }[], chemin: string, accueil: string) {
  let meilleur: { href: string; long: number } | null = null;
  for (const l of liens) {
    for (const p of [l.href, ...(l.actifSur ?? [])]) {
      const ok = p === accueil ? chemin === p : chemin === p || chemin.startsWith(p + "/");
      if (ok && (!meilleur || p.length > meilleur.long)) meilleur = { href: l.href, long: p.length };
    }
  }
  return meilleur?.href;
}
