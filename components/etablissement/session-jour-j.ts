"use client";

import { useMonde } from "@/lib/demo/etat";
import { useEtablissement } from "@/lib/demo/etablissement";
import * as M from "@/lib/moteur";
import { SESSION_ETUDIANT } from "@/components/etudiant/evaluation";

/** Session du jour J : la prochaine session de l'établissement (celle de la démo étudiant à l'UGB). */
export function useSessionJourJ() {
  const m = useMonde();
  const { id } = useEtablissement();
  const prochaine = M.sessionsAVenir(m, { etablissementId: id }).sort((a, b) => a.debut.localeCompare(b.debut))[0];
  return prochaine?.id ?? SESSION_ETUDIANT;
}
