import type { Metadata } from "next";
import Link from "next/link";
import { NouvelleDemandeBailleur } from "@/components/beta/bailleur";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Nouvelle demande bailleur" };

// Maquette de référence : design/screens/beta__BailleurNouvelle.jpg
export default async function BailleurNouvelle() {
  const d = await getEcran("BailleurNouvelle");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/bailleur/demandes">Mes échanges</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nouvelle demande</span>
      </nav>
      <header>
        <h1 className="m-h1">Nouvelle demande</h1>
        <p className="m-sous">Écrivez à la Fondation. Elle vous répond sous 72 h.</p>
      </header>
      <NouvelleDemandeBailleur choix={d.choix} />
    </>
  );
}
