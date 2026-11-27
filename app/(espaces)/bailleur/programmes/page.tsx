import type { Metadata } from "next";
import { ProgrammeBailleur } from "@/components/beta/bailleur";

export const metadata: Metadata = { title: "Programme" };

// Maquette de référence : design/screens/beta__BailleurProgramme.jpg
export default async function BailleurProgramme({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const { p } = await searchParams;
  return <ProgrammeBailleur programmeId={p} />;
}
