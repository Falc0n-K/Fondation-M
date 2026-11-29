import type { Metadata } from "next";
import { ProposerProfil } from "@/components/universite/proposer";

export const metadata: Metadata = { title: "Proposer un intervenant" };

// Maquette de référence : design/screens/universite__ProposerIntervenant.jpg
export default function ProposerIntervenant() {
  return <ProposerProfil />;
}
