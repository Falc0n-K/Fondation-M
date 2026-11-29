import type { Metadata } from "next";
import { ProfilTisseur } from "@/components/intervenant/profil";

export const metadata: Metadata = { title: "Mon profil" };

// Maquette de référence : design/screens/intervenant__IntProfil.jpg
export default function IntProfil() {
  return <ProfilTisseur />;
}
