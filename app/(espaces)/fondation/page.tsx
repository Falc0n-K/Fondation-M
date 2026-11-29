import type { Metadata } from "next";
import { AccueilFondation } from "@/components/fondation/accueil";
import { getUtilisateurCourant } from "@/lib/data";

export const metadata: Metadata = { title: "Tableau de bord de la coordination" };

// Maquette de référence : design/screens/fondation__Minimal.jpg
export default async function PageAccueilFondation() {
  const moi = await getUtilisateurCourant("fondation");
  return <AccueilFondation utilisateur={moi} />;
}
