import type { Metadata } from "next";
import { Suspense } from "react";
import { EvaluationEtudiant } from "@/components/etudiant/evaluation";

export const metadata: Metadata = { title: "Noter le tisseur" };

// Maquette de référence : design/screens/etudiant__Evaluation.jpg
export default function Evaluation() {
  return (
    <Suspense>
      <EvaluationEtudiant />
    </Suspense>
  );
}
