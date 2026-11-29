import type { Metadata } from "next";
import { FicheIntervenant } from "@/components/fondation/reseau";

export const metadata: Metadata = { title: "Fiche d'un tisseur" };

// Maquette de référence : design/screens/fondation__IntervenantFiche.jpg
export default async function PageFiche({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <FicheIntervenant id={id} />;
}
