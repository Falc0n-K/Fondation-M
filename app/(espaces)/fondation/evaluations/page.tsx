import type { Metadata } from "next";
import { Onglets } from "@/components/onglets";
import { Evaluations } from "@/components/fondation/evaluations";

export const metadata: Metadata = { title: "Évaluations" };

// Maquette de référence : design/screens/fondation__Evaluations.jpg
export default function PageEvaluations() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">La parole des jeunes</p>
          <h1 className="m-h1">Ce que les jeunes nous disent</h1>
          <p className="m-sous">Avis anonymes après chaque session. Une synthèse n&apos;apparaît qu&apos;à partir de 5 réponses.</p>
        </div>
      </header>
      <Onglets groupe="impact" />
      <Evaluations />
    </>
  );
}
