import { EspaceLayout } from "@/components/espace-layout";

// Les écrans mobiles de l'espace (hors coque) vivent à côté de ce groupe.
export default function LayoutIntervenant({ children }: { children: React.ReactNode }) {
  return <EspaceLayout espace="intervenant">{children}</EspaceLayout>;
}
