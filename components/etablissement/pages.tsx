"use client";

// Petits raccords entre les pages serveur de l'espace Établissement et l'établissement représenté.
import { Evaluations } from "@/components/fondation/evaluations";
import { useEtablissement } from "@/lib/demo/etablissement";

/** Évaluations limitées aux sessions de l'établissement représenté. */
export function EvaluationsEtablissement() {
  const { id } = useEtablissement();
  return <Evaluations key={id} etablissementId={id} />;
}
