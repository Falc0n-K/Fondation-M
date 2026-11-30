import type { Metadata } from "next";
import { Suspense } from "react";
import { SuiviEleve } from "@/components/etablissement/suivi-eleve";
import { Reserve } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Suivi d'un élève" };

// Maquette de référence : design/screens/ecole__EcoleSuiviEleve.jpg
export default function PageSuiviEleve() {
  return (
    <Suspense>
      <Reserve pour="scolaire">
        <SuiviEleve />
      </Reserve>
    </Suspense>
  );
}
