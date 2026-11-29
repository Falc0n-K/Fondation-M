import type { Metadata } from "next";
import Link from "next/link";
import { ChiffresBailleur, ProgrammesBailleur } from "@/components/beta/bailleur";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Tableau de bord bailleur" };

// Maquette de référence : design/screens/beta__BailleurAccueil.jpg
export default function BailleurAccueil() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Binta, voici ce que votre soutien fait naître</h1>
          <p className="m-sous">L&apos;impact des programmes financés par Fonds Teranga, en temps réel.</p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/demandes/nouvelle" className="m-btn m-btn--accent">
            <Icon name="plus" size={16} />
            Écrire à la Fondation
          </Link>
        </div>
      </header>
      <h2 className="m-sec-t">
        Ce que votre soutien a rendu possible
        <small>Derrière ces chiffres, des jeunes qui ont rencontré un métier.</small>
      </h2>
      <ChiffresBailleur />
      <div className="m-grid">
        <ProgrammesBailleur />
      </div>
    </>
  );
}
