import type { Metadata } from "next";
import { AccueilIntervenant } from "@/components/intervenant/accueil";

export const metadata: Metadata = { title: "Accueil du tisseur" };

// Maquette de référence : design/screens/intervenant__IntAccueil.jpg
export default function PageAccueilIntervenant() {
  return <AccueilIntervenant />;
}
