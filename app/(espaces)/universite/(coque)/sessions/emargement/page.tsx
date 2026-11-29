import type { Metadata } from "next";
import { EmargementSurPlace } from "@/components/universite/jour-j";

export const metadata: Metadata = { title: "Émargement sur place" };

// Maquette de référence : design/screens/universite__UnivEmargement.jpg
// Étudiants majeurs seulement : les mineurs sont émargés par leur école, sur sa feuille.
export default function UnivEmargement() {
  return <EmargementSurPlace />;
}
