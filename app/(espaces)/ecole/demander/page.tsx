import type { Metadata } from "next";
import { Suspense } from "react";
import { DemandeUniversite } from "@/components/universite/demande";

export const metadata: Metadata = { title: "Demander une session" };

// Maquettes de référence : design/screens/ecole__EcoleReserver.jpg et EcoleReserver2.jpg.
// Écart assumé : la demande passe par la Fondation (pas de réservation directe), même moteur que l'université.
export default function DemanderEcole() {
  return (
    <Suspense>
      <DemandeUniversite etablissementId="manguiers" base="/ecole/sessions" />
    </Suspense>
  );
}
