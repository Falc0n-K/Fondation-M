import type { Metadata } from "next";
import Link from "next/link";
import { EtapeProfilEcole } from "@/components/inscription/activation-ecole";
import { CoteA } from "@/components/inscription/cote";

export const metadata: Metadata = { title: "Activer son compte 2/3, profil de l'école" };

// Maquette de référence : design/screens/onboarding__EcoleActiv2.jpg
export default function EcoleActiv2() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/mer1.jpg" position="center 55%" sur="Invitation de la Fondation M" titre="Parlez-nous de votre établissement.">
        Le niveau et les filières nous aident à proposer les bons tisseurs de destins à vos élèves.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Activation du compte</span>
          <Link href="/connexion">Enregistrer et finir plus tard</Link>
        </div>
        <EtapeProfilEcole />
      </main>
    </div>
  );
}
