"use client";

// Établissement de démonstration dans l'espace Établissement, mémorisé dans le navigateur.
// Un seul persona (Mme Lemare, Groupe ISM) ; le sélecteur montre l'espace tel qu'une université
// ou un lycée le voit, avec ses fonctions propres (élèves mineurs et autorisations pour un lycée).
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useMonde } from "./etat";
import type { Etablissement, Referent } from "./monde";

const CLE = "fm-etablissement";
export const ETAB_PAR_DEFAUT = "ism";
/** Établissements proposés par le sélecteur de démonstration. */
export const ETABS_DEMO = ["ism", "ugb", "manguiers"] as const;

const Ctx = createContext<{ id: string; choisir: (id: string) => void }>({ id: ETAB_PAR_DEFAUT, choisir: () => {} });

export function EtablissementDemo({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<string>(ETAB_PAR_DEFAUT);
  useEffect(() => {
    try {
      const v = localStorage.getItem(CLE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture du choix mémorisé après hydratation
      if (v && (ETABS_DEMO as readonly string[]).includes(v)) setId(v);
    } catch {}
  }, []);
  const choisir = useCallback((v: string) => {
    setId(v);
    try {
      localStorage.setItem(CLE, v);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ id, choisir }}>{children}</Ctx.Provider>;
}

export type EtablissementCourant = {
  id: string;
  etab: Etablissement;
  referent: Referent;
  /** Collège ou lycée : élèves mineurs, autorisations parentales, émargement par l'école. */
  scolaire: boolean;
  /** « étudiants » ou « élèves » */
  jeunes: string;
  choisir: (id: string) => void;
};

/** Établissement représenté dans l'espace Établissement, et sa personne référente. */
export function useEtablissement(): EtablissementCourant {
  const { id, choisir } = useContext(Ctx);
  const m = useMonde();
  const etab = m.etablissements.find((e) => e.id === id) ?? (m.etablissements.find((e) => e.id === ETAB_PAR_DEFAUT) as Etablissement);
  const referent = m.referents.find((r) => r.id === etab.referentId) as Referent;
  const scolaire = etab.type !== "universite";
  return { id: etab.id, etab, referent, scolaire, jeunes: scolaire ? "élèves" : "étudiants", choisir };
}
