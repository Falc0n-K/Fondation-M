import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Universités" };

// Maquette de référence : design/screens/fondation__Universites.jpg
export default async function Universites() {
  const d = await getEcran("Universites");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Nos établissements partenaires</p>
          <h1 className="m-h1">Les campus et les écoles où se tissent les destins</h1>
          <p className="m-sous">
            Les établissements partenaires et leurs référents. Chaque université est validée par la Fondation.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/etablissements/inviter" className="m-btn m-btn--accent">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Inviter un établissement
          </Link>
        </div>
      </header>
      <div className="m-kpis">
        {d.cards.map((x, i) => (
          <div key={i} className="m-card m-kpi2">
            <p className="m-lab">{x.lab}</p>
            <p className={x.classeP}>{x.big}</p>
            <p className="m-evol">{x.evol}</p>
          </div>
        ))}
      </div>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>6 universités</caption>
          <thead>
            <tr>
              <th scope="col">Université</th>
              <th scope="col">Ville</th>
              <th scope="col">Référent</th>
              <th scope="col">Demandes</th>
              <th scope="col">Statut</th>
              <th scope="col">
                <span className="m-doux">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {d.lignes.map((x, i) => (
              <tr key={i}>
                <td>
                  <span className="m-who">
                    <span className={x.classeAv}>{x.universite}</span>
                    {x.universite2}
                  </span>
                </td>
                <td>{x.ville}</td>
                <td>
                  {x.referent}
                  <span className="m-sub">Référent</span>
                </td>
                <td>{x.demandes}</td>
                <td>
                  <span className={x.classeSt}>{x.statut}</span>
                </td>
                <td>
                  <Link href="/fondation/agenda" className="m-btn m-btn--petit">
                    Ouvrir
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
