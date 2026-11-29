import type { Metadata } from "next";
import { SuiviDemande } from "@/components/universite/suivi";

export const metadata: Metadata = { title: "Suivi d'une session" };

// Même moteur que le suivi université : statuts, étapes, bilan et remerciement.
export default async function PageSessionEcole({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SuiviDemande id={id} base="/ecole/sessions" />;
}
