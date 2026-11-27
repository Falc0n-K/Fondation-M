import type { Metadata } from "next";
import { NouvelleSession } from "@/components/fondation/session-nouvelle";

export const metadata: Metadata = { title: "Créer une session" };

// Maquette de référence : design/screens/fondation__SessionNouvelle.jpg
export default function SessionNouvelle() {
  return <NouvelleSession />;
}
