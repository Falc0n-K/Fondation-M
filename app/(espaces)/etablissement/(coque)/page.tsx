import type { Metadata } from "next";
import { AccueilEtablissement } from "@/components/accueil-etablissement";
import { ParEtablissement } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Accueil" };

// Maquettes de référence : design/screens/universite__UnivAccueil.jpg et ecole__EcoleAccueil.jpg
export default function AccueilEtab() {
  return (
    <ParEtablissement>
      <AccueilEtablissement />
    </ParEtablissement>
  );
}
