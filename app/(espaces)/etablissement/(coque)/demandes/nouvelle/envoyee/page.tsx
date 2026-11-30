import type { Metadata } from "next";
import { Suspense } from "react";
import { DemandeEnvoyee } from "@/components/etablissement/demande";

export const metadata: Metadata = { title: "Demande envoyée" };

// Maquette de référence : design/screens/universite__UnivConfirmation.jpg
export default function PageEnvoyee() {
  return (
    <Suspense>
      <DemandeEnvoyee />
    </Suspense>
  );
}
