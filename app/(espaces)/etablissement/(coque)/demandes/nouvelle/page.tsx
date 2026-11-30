import type { Metadata } from "next";
import { Suspense } from "react";
import { DemandeUniversite } from "@/components/etablissement/demande";
import { ParEtablissement } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Demander une session" };

// Maquettes de référence : design/screens/universite__Demande.jpg, UnivDemande3.jpg, UnivDemande4.jpg (fusionnées en 2 étapes)
export default function NouvelleDemande() {
  return (
    <Suspense>
      <ParEtablissement>
        <DemandeUniversite />
      </ParEtablissement>
    </Suspense>
  );
}
