import type { Metadata } from "next";
import { EvaluationsEtablissement } from "@/components/etablissement/pages";

export const metadata: Metadata = { title: "Évaluations" };

// Maquette de référence : design/screens/universite__UnivBilan.jpg
// Même moteur que les évaluations de la Fondation, limité aux sessions de l'université.
export default function EvaluationsUniversite() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">La parole de vos jeunes</p>
          <h1 className="m-h1">Ce que vos jeunes retiennent</h1>
          <p className="m-sous">Avis anonymes après chaque session. La synthèse d&apos;une session n&apos;apparaît qu&apos;à partir de 5 réponses.</p>
        </div>
      </header>
      <EvaluationsEtablissement />
    </>
  );
}
