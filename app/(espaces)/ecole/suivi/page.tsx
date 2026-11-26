import type { Metadata } from "next";
import { Suspense } from "react";
import { SuiviEleve } from "@/components/ecole/suivi";

export const metadata: Metadata = { title: "Suivi d'un élève" };

// Maquette de référence : design/screens/ecole__EcoleSuiviEleve.jpg
export default function PageSuiviEleve() {
  return (
    <Suspense>
      <SuiviEleve />
    </Suspense>
  );
}
