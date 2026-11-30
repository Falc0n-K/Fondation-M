import type { Metadata } from "next";
import { AccueilMecene } from "@/components/beta/mecene";

export const metadata: Metadata = { title: "L'impact de votre soutien" };

// Maquette de référence : design/screens/beta__BailleurAccueil.jpg, refondue selon la note de cadrage
// (persona de M. Diaw : traçabilité du soutien, parité, âges, fréquence, fiches de terrain, visites).
export default function BailleurAccueil() {
  return <AccueilMecene />;
}
