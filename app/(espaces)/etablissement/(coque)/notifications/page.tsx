import type { Metadata } from "next";
import { PageNotifications } from "@/components/notifications";

export const metadata: Metadata = { title: "Notifications" };

// Maquette de référence : design/screens/universite__NotifUniv.jpg
export default function Notifications() {
  return <PageNotifications espace="etablissement" sous="Awa Diop suit vos demandes." />;
}
