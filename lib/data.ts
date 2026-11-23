// Point d'accès unique aux données. Aujourd'hui : données de démo.
// Quand Supabase sera branché, seules ces fonctions changeront, pas les écrans.
import { intervenants, tableauEcole, tableauFondation, utilisateurs } from "./demo/donnees";
import type { Espace, Intervenant, Utilisateur } from "./types";

export async function getUtilisateurCourant(espace: Espace): Promise<Utilisateur> {
  return utilisateurs[espace];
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
