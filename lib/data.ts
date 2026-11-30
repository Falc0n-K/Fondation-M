// Point d'accès unique aux données côté serveur. Aujourd'hui : le monde de la démo.
// Quand Supabase sera branché, seules ces fonctions changeront, pas les écrans.
// Les écrans interactifs lisent le même monde côté navigateur (lib/demo/etat.tsx)
// et appellent les mêmes calculs (lib/moteur.ts).
import { utilisateurs } from "./demo/donnees";
import { mondeInitial } from "./demo/monde";
import { ecrans } from "./demo/ecrans";
import * as M from "./moteur";
import type { Espace, Utilisateur } from "./types";

const monde = mondeInitial();

export async function getMonde() {
  return monde;
}

export async function getUtilisateurCourant(espace: Espace): Promise<Utilisateur> {
  return utilisateurs[espace];
}

export async function getNotificationsNonLues(espace: "fondation" | "universite" | "ecole" | "intervenant") {
  return M.nonLues(monde, espace);
}

export async function getTisseurs() {
  return M.tisseursValides(monde);
}

export async function getTisseur(id: string) {
  return M.tisseur(monde, id);
}

export async function getDemande(id: string) {
  return M.demande(monde, id);
}

export async function getIndicateurs() {
  return M.indicateurs(monde);
}

export async function getStatsEtablissement(id: string) {
  return M.statsEtablissement(monde, id);
}

export async function getStatsTisseur(id: string) {
  return M.statsTisseur(monde, id);
}

// Données de démonstration propres à un écran porté depuis les maquettes
// (textes de cartes, listes d'options). Les chiffres viennent du monde ci-dessus.
export type NomEcran = keyof typeof ecrans;

export async function getEcran<K extends NomEcran>(nom: K): Promise<(typeof ecrans)[K]> {
  return ecrans[nom];
}

/** Chiffres du pilote pour le site public, calculés par le moteur. */
export async function getChiffresPilote() {
  return M.chiffresPilote(monde);
}

export async function getPartenairesSite() {
  return M.partenairesSite(monde);
}
