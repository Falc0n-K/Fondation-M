import { EspaceLayout } from "@/components/espace-layout";

export default function LayoutEntreprise({ children }: { children: React.ReactNode }) {
  return <EspaceLayout espace="entreprise">{children}</EspaceLayout>;
}
