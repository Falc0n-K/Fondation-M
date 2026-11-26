import type { Metadata } from "next";
import { PageNotifications } from "@/components/notifications";

export const metadata: Metadata = { title: "Notifications" };

// Maquette de référence : design/screens/universite__NotifUniv.jpg (pas de maquette école, même gabarit)
export default function Notifications() {
  return <PageNotifications espace="ecole" sous="Awa Diop suit vos demandes." />;
}
