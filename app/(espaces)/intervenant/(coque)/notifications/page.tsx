import type { Metadata } from "next";
import { PageNotifications } from "@/components/notifications";

export const metadata: Metadata = { title: "Notifications" };

// Maquette de référence : design/screens/intervenant__NotifInt.jpg
export default function Notifications() {
  return <PageNotifications espace="intervenant" sous="Merci pour votre engagement." />;
}
