import { EspaceLayout } from "@/components/espace-layout";

// Espace des mécènes et partenaires financiers, sur invitation de la Fondation uniquement (décision du 27 novembre).
// Il n'est plus en bêta : le persona du mécène (M. Diaw) fait partie du pilote selon la note de cadrage.
export default function LayoutBailleur({ children }: { children: React.ReactNode }) {
  return <EspaceLayout espace="bailleur">{children}</EspaceLayout>;
}
