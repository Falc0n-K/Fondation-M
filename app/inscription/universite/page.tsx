import type { Metadata } from "next";
import Link from "next/link";
import { CoteA } from "@/components/inscription/cote";
import { EtapeEtablissement } from "@/components/inscription/universite";

export const metadata: Metadata = { title: "Université 1/5 : établissement" };

// Maquette de référence : design/screens/onboarding__InscUniv1.jpg
export default function InscUniv1() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/foule2.jpg" position="center 45%" sur="Pour les universités" titre="Vos étudiants méritent de rencontrer des parcours réels.">
        Inscrivez votre établissement. La Fondation s&apos;occupe de trouver les bons tisseurs de destins.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/inscription">Changer de profil</Link>
        </div>
        <EtapeEtablissement />
      </main>
    </div>
  );
}
