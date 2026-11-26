import type { Metadata } from "next";
import { FicheEtablissement } from "@/components/fondation/reseau";

export const metadata: Metadata = { title: "Fiche d'un établissement" };

// Nouvelle fiche, sans maquette dédiée.
export default async function PageFicheEtab({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <FicheEtablissement id={id} />;
}
