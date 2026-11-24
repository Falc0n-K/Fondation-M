// Point d'accès unique aux données. Aujourd'hui : données de démo.
// Quand Supabase sera branché, seules ces fonctions changeront, pas les écrans.
import { intervenants, notificationsNonLues, tableauEcole, tableauFondation, utilisateurs } from "./demo/donnees";
import { ecrans } from "./demo/ecrans";
import type { Espace, Intervenant, Utilisateur } from "./types";

export async function getUtilisateurCourant(espace: Espace): Promise<Utilisateur> {
  return utilisateurs[espace];
}

export async function getNotificationsNonLues(espace: Espace): Promise<number> {
  return notificationsNonLues[espace];
}

export async function getIntervenants(): Promise<Intervenant[]> {
  return intervenants;
}

export async function getIntervenant(id: string): Promise<Intervenant | undefined> {
  return intervenants.find((i) => i.id === id);
}

export async function getTableauFondation() {
  return tableauFondation;
}

export async function getTableauEcole() {
  return tableauEcole;
}

// Données de démonstration propres à un écran porté depuis les maquettes
// (lignes de tableaux, cartes, listes). Une table Supabase remplacera chaque liste.
export type NomEcran = keyof typeof ecrans;

export async function getEcran<K extends NomEcran>(nom: K): Promise<(typeof ecrans)[K]> {
  return ecrans[nom];
}
