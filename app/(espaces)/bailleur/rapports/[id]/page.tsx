import type { Metadata } from "next";
import { RapportDetail } from "@/components/fondation/rapport";

export const metadata: Metadata = { title: "Rapport d'impact" };

// Pas de maquette dédiée : page imprimable d'un rapport publié.
export default async function PageRapport({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RapportDetail id={id} />;
}
