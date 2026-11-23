import { EspaceLayout } from "@/components/espace-layout";

export default function LayoutEcole({ children }: { children: React.ReactNode }) {
  return <EspaceLayout espace="ecole">{children}</EspaceLayout>;
}
