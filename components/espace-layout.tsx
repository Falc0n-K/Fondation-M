import { AppShell } from "./app-shell";
import { getNotificationsNonLues, getUtilisateurCourant } from "@/lib/data";
import type { Espace } from "@/lib/types";

// Coque commune des espaces connectés : menu latéral, assistant, cloche.
export async function EspaceLayout({ espace, children }: { espace: Espace; children: React.ReactNode }) {
  const [utilisateur, notifications] = await Promise.all([
    getUtilisateurCourant(espace),
    getNotificationsNonLues(espace),
  ]);
  return (
    <AppShell espace={espace} utilisateur={utilisateur} notifications={notifications}>
      {children}
    </AppShell>
  );
}
