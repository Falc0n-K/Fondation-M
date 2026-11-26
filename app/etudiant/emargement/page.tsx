import type { Metadata } from "next";
import { Suspense } from "react";
import { EmargementEtudiant } from "@/components/etudiant/emargement";

export const metadata: Metadata = { title: "Émargement" };

// Maquette de référence : design/screens/etudiant__EtuEmargement.jpg
export default function EtuEmargement() {
  return (
    <Suspense>
      <EmargementEtudiant />
    </Suspense>
  );
}
