import type { Metadata } from "next";
import { SuiviDemande } from "@/components/etablissement/demandes";

export const metadata: Metadata = { title: "Suivi d'une demande" };

// Maquettes de référence : design/screens/universite__UnivDemandeDetail.jpg et universite__UnivBilan.jpg
export default async function PageSuivi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SuiviDemande id={id} />;
}
