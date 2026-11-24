import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Bailleurs" };

// Maquette de référence : design/screens/fondation__FondationBailleurs.jpg
export default async function FondationBailleurs() {
  const d = await getEcran("FondationBailleurs");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Nos soutiens</p>
          <h1 className="m-h1">Les partenaires qui rendent les rencontres possibles</h1>
          <p className="m-sous">
            Les partenaires financiers et leurs demandes. Visible par l'administration et le rôle Impact et
            partenaires.
          </p>
        </div>
        <div className="m-btns">
          <button className="m-btn m-btn--accent" type="button">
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
            Inviter un bailleur
          </button>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        <button role="tab" aria-selected="true">
          Demandes <i>3</i>
        </button>
        <button role="tab" aria-selected="false">
          Bailleurs <i>4</i>
        </button>
        <button role="tab" aria-selected="false">
          Rapports
        </button>
      </div>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>3 demandes</caption>
          <thead>
            <tr>
              <th scope="col">Bailleur</th>
              <th scope="col">Demande</th>
              <th scope="col">Reçue</th>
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
                    <span className={x.classeAv}>{x.bailleur}</span>
                    {x.bailleur2}
                  </span>
                </td>
                <td>{x.demande}</td>
                <td>{x.recue}</td>
                <td>
                  <span className={x.classeSt}>{x.statut}</span>
                </td>
                <td>
                  <Link href="/fondation/demandes" className="m-btn m-btn--petit">
                    {x.action}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="m-info">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v6M12 7.5v.01" />
        </svg>
        <div>
          <b>Bêta</b>
          <p>Ces écrans arrivent après le pilote universités. Les noms des bailleurs sont des exemples.</p>
        </div>
      </div>
    </>
  );
}
