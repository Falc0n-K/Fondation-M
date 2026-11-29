import type { Metadata } from "next";
import { RapportsPublies } from "@/components/fondation/rapport";

export const metadata: Metadata = { title: "Rapports" };

// Maquette de référence : design/screens/beta__BailleurRapports.jpg
// Seuls les rapports réellement publiés par la Fondation apparaissent (monde.rapports).
export default function BailleurRapports() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos rapports d&apos;impact</p>
          <h1 className="m-h1">Des chiffres, et surtout des visages</h1>
          <p className="m-sous">Les rapports d&apos;impact préparés par la Fondation pour vos programmes.</p>
        </div>
      </header>
      <RapportsPublies lienDetail="/bailleur/rapports" />
    </>
  );
}
