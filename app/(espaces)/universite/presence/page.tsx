import type { Metadata } from "next";
import { FeuillePresence } from "@/components/universite/jour-j";

export const metadata: Metadata = { title: "Feuille de présence" };

// Maquette de référence : design/screens/universite__UnivPresence.jpg
export default function UnivPresence() {
  return <FeuillePresence />;
}
