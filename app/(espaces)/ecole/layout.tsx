import { AppShell } from "@/components/app-shell";
import { getTableauEcole, getUtilisateurCourant } from "@/lib/data";

export default async function LayoutEcole({ children }: { children: React.ReactNode }) {
  const [utilisateur, tableau] = await Promise.all([
    getUtilisateurCourant("ecole"),
    getTableauEcole(),
  ]);
  return (
    <AppShell espace="ecole" utilisateur={utilisateur} notifications={tableau.notificationsNonLues}>
      {children}
    </AppShell>
  );
}
