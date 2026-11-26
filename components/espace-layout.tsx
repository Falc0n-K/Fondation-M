import { AppShell } from "./app-shell";
import { getUtilisateurCourant } from "@/lib/data";
import { betaActive } from "@/lib/flags";
import type { Espace } from "@/lib/types";

// Coque commune des espaces connectés : menu latéral (ou barre du bas sur mobile),
// assistant, pastille de démo et cloche de notifications.
export async function EspaceLayout({ espace, children }: { espace: Espace; children: React.ReactNode }) {
  const utilisateur = await getUtilisateurCourant(espace);
  return (
    <AppShell espace={espace} utilisateur={utilisateur} beta={betaActive}>
      {children}
    </AppShell>
  );
}
