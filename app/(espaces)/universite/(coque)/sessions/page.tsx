import type { Metadata } from "next";
import { LienSession } from "@/components/universite/jour-j";

export const metadata: Metadata = { title: "Lien de la session pour les étudiants" };

// Maquette de référence : design/screens/universite__UnivLienSession.jpg
export default function UnivLienSession() {
  return <LienSession />;
}
