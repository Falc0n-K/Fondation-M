import type { Metadata } from "next";
import { PageAide } from "@/components/compte";

export const metadata: Metadata = { title: "Aide" };

// Pas de maquette : aide de l'espace, adaptée à son rôle.
export default function Page() {
  return <PageAide espace="etablissement" />;
}
