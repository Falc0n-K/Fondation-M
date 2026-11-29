import type { Metadata } from "next";
import { AccueilEtablissement } from "@/components/accueil-etablissement";

export const metadata: Metadata = { title: "Accueil de l'école" };

// Maquette de référence : design/screens/ecole__EcoleAccueil.jpg
export default function AccueilEcole() {
  return (
    <AccueilEtablissement
      etablissementId="manguiers"
      espace="ecole"
      titre="Bonjour Madame Lemare, merci d'ouvrir des portes à vos élèves"
      base="/ecole"
      lienDemander="/ecole/demander"
      libelleJeunes="élèves"
    />
  );
}
