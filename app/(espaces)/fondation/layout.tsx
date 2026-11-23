import { AppShell } from "@/components/app-shell";
import { getTableauFondation, getUtilisateurCourant } from "@/lib/data";

export default async function LayoutFondation({ children }: { children: React.ReactNode }) {
  const [utilisateur, tableau] = await Promise.all([
    getUtilisateurCourant("fondation"),
    getTableauFondation(),
  ]);
  return (
    <AppShell espace="fondation" utilisateur={utilisateur} notifications={tableau.notificationsNonLues}>
      {children}
    </AppShell>
  );
}
