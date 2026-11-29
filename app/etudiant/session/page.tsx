import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSessionEtudiant } from "@/components/etudiant/session";

export const metadata: Metadata = { title: "Page de la session" };

// Maquette de référence : design/screens/etudiant__EtuSession.jpg
export default function EtuSession() {
  return (
    <Suspense>
      <PageSessionEtudiant />
    </Suspense>
  );
}
