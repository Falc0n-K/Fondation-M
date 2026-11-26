import type { Metadata } from "next";
import { Onglets, BandeauLecture } from "@/components/onglets";
import { GenererRapport } from "@/components/fondation/rapport";
import { betaActive } from "@/lib/flags";

export const metadata: Metadata = { title: "Générer un rapport" };

// Maquette de référence : design/screens/fondation__RapportGenerer.jpg
export default function Rapports() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Rendre compte</p>
          <h1 className="m-h1">Générer un rapport d&apos;impact</h1>
          <p className="m-sous">Générez, relisez, puis publiez. Le partenaire voit le rapport dans son espace.</p>
        </div>
      </header>
      <Onglets groupe="impact" />
      <BandeauLecture entree="impact" />
      <GenererRapport beta={betaActive} />
    </>
  );
}
