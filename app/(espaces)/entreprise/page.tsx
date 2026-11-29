import type { Metadata } from "next";
import { AccueilEntreprise } from "@/components/beta/entreprise-accueil";

export const metadata: Metadata = { title: "Accueil" };

// Maquette de référence : design/screens/entreprise__EntrepriseAccueil.jpg
export default function PageAccueilEntreprise() {
  return <AccueilEntreprise />;
}
