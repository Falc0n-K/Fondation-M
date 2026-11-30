import type { Metadata } from "next";
import { PageParametres } from "@/components/compte";

export const metadata: Metadata = { title: "Paramètres personnels" };

// Pas de maquette : paramètres personnels de l'espace, adaptés à son rôle.
export default function Page() {
  return <PageParametres espace="etablissement" />;
}
