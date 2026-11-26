import type { Metadata } from "next";
import { ProposerTisseur } from "@/components/fondation/proposer";

export const metadata: Metadata = { title: "Proposer un tisseur" };

// Maquette de référence : design/screens/fondation__DemandeProposer.jpg
export default async function PageProposer({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProposerTisseur id={id} />;
}
