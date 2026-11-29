import type { Metadata } from "next";
import { PageNotifications } from "@/components/notifications";

export const metadata: Metadata = { title: "Notifications" };

// Maquette de référence : design/screens/fondation__NotifFondation.jpg
export default function Notifications() {
  return <PageNotifications espace="fondation" sous="Chaque ligne est une rencontre qui avance." />;
}
