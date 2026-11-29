import type { Metadata } from "next";
import { Suspense } from "react";
import { EvaluationAppris } from "@/components/etudiant/evaluation";

export const metadata: Metadata = { title: "Ce que j'ai appris" };

// Maquette de référence : design/screens/etudiant__Evaluation2.jpg
export default function Evaluation2() {
  return (
    <Suspense>
      <EvaluationAppris />
    </Suspense>
  );
}
