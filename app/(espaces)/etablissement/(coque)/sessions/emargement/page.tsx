import type { Metadata } from "next";
import { EmargementSurPlace } from "@/components/etablissement/jour-j";
import { Reserve } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Émargement sur place" };

// Maquette de référence : design/screens/universite__UnivEmargement.jpg
// Étudiants majeurs seulement : les mineurs sont émargés par leur école, sur sa feuille.
export default function UnivEmargement() {
  return <Reserve pour="superieur">
        <EmargementSurPlace />
      </Reserve>;
}
