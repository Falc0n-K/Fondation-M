import type { Metadata } from "next";
import { Onglets, BandeauLecture } from "@/components/onglets";
import { IndicateursImpact } from "@/components/fondation/impact";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Impact et indicateurs" };

// Maquette de référence : design/screens/fondation__Impact.jpg
export default async function Impact() {
  const d = await getEcran("Impact");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Fil après fil</p>
          <h1 className="m-h1">Voici l'impact de notre travail sur la jeunesse</h1>
          <p className="m-sous">
            Douze indicateurs, regroupés en quatre questions. Derrière chaque chiffre, des jeunes et des tisseurs.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/rapports" className="m-btn m-btn--accent">
            Préparer un rapport
          </Link>
        </div>
      </header>
      <Onglets groupe="impact" />
      <BandeauLecture entree="impact" />
      <IndicateursImpact />
      <div className="m-card">
        <p className="m-lab" style={{ marginBottom: "10px" }}>
          Comment nous collectons chaque indicateur
        </p>
        <div className="m-table-wrap">
          <table className="m-table im-t">
            <thead>
              <tr>
                <th>Indicateur</th>
                <th>Définition</th>
                <th>Outil de collecte</th>
                <th>Moment</th>
                <th>Qui renseigne</th>
              </tr>
            </thead>
            <tbody>
              {d.lignes.map((x, i) => (
                <tr key={i}>
                  <td>{x.indicateur}</td>
                  <td>{x.definition}</td>
                  <td>{x.outilDeCollecte}</td>
                  <td>{x.moment}</td>
                  <td>{x.quiRenseigne}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
