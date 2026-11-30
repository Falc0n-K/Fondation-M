import type { Metadata } from "next";
import { FeuillePresence } from "@/components/etablissement/jour-j";
import { Reserve } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Feuille de présence" };

// Maquette de référence : design/screens/universite__UnivPresence.jpg
export default function UnivPresence() {
  return <Reserve pour="superieur">
        <FeuillePresence />
      </Reserve>;
}
