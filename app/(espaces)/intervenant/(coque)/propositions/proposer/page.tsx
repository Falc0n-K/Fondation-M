import type { Metadata } from "next";
import { ProposerIntervention } from "@/components/intervenant/profil";

export const metadata: Metadata = { title: "Proposer une intervention" };

// Maquette de référence : design/screens/intervenant__IntProposer.jpg
// Crée une demande d'origine « tisseur » dans la file de la Fondation.
export default function IntProposer() {
  return <ProposerIntervention />;
}
