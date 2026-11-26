import { notFound } from "next/navigation";
import { EspaceLayout } from "@/components/espace-layout";
import { betaActive } from "@/lib/flags";

// Espace en bêta : masqué en production (voir lib/flags.ts).
export default function LayoutEntreprise({ children }: { children: React.ReactNode }) {
  if (!betaActive) notFound();
  return <EspaceLayout espace="entreprise">{children}</EspaceLayout>;
}
