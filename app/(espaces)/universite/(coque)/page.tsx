import type { Metadata } from "next";
import { AccueilEtablissement } from "@/components/accueil-etablissement";

export const metadata: Metadata = { title: "Accueil université" };

// Maquette de référence : design/screens/universite__UnivAccueil.jpg
// Même moteur que l'accueil École (spotlight, fil d'activité, prochaines rencontres).
export default function UnivAccueil() {
  return (
    <AccueilEtablissement
      etablissementId="ugb"
      espace="universite"
      titre="Bonjour Moussa, merci d'ouvrir vos amphis aux parcours réels"
      base="/universite"
      lienDemander="/universite/demandes/nouvelle"
      libelleJeunes="étudiants"
    />
  );
}
