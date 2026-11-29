import type { Metadata } from "next";
import { DetailDemandeFondation } from "@/components/fondation/demande-detail";

export const metadata: Metadata = { title: "Détail d'une demande" };

// Maquette de référence : design/screens/fondation__DemandeDetail.jpg
export default async function PageDemande({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DetailDemandeFondation id={id} />;
}
