import type { Metadata } from "next";
import Link from "next/link";
import { CoteA } from "@/components/inscription/cote";
import { EtapeReferent } from "@/components/inscription/universite";

export const metadata: Metadata = { title: "Université 2/5 : référent" };

// Maquette de référence : design/screens/onboarding__InscUniv2.jpg
export default function InscUniv2() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/mer1.jpg" position="center 55%" sur="Pour les universités" titre="Une personne, et tout devient simple.">
        Le référent reçoit les propositions de la Fondation, confirme les sessions et partage le lien avec les étudiants.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/connexion">Enregistrer et finir plus tard</Link>
        </div>
        <EtapeReferent />
      </main>
    </div>
  );
}
