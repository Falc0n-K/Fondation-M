import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Mes sessions" };

// Maquette de référence : design/screens/intervenant__IntSessions.jpg
export default async function IntSessions() {
  const d = await getEcran("IntSessions");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos rencontres</p>
          <h1 className="m-h1">Les étudiants que vous avez inspirés</h1>
          <p className="m-sous">Vos interventions passées et à venir, avec la synthèse anonyme des avis.</p>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        {d.boutons.map((x, i) => (
          <button key={i} role="tab" aria-selected={x.selected}>
            {x.bouton}
            <i>{x.pastille}</i>
          </button>
        ))}
      </div>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>8 sessions</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Session</th>
              <th scope="col">Statut</th>
              <th scope="col">Avis des étudiants</th>
              <th scope="col">
                <span className="m-doux">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {d.lignes.map((x, i) => (
              <tr key={i}>
                <td>
                  <b>{x.date}</b>
                </td>
                <td>
                  {x.session}
                  <span className="m-sub">{x.session2}</span>
                </td>
                <td>
                  <span className={x.classeSt}>{x.statut}</span>
                </td>
                <td className="m-doux">{x.avisDesEtudiants}</td>
                <td>
                  <Link href={x.lien ?? "#"} className="m-btn m-btn--petit">
                    {x.action}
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
