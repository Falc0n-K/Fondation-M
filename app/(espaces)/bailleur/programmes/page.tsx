import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Programme" };

// Maquette de référence : design/screens/beta__BailleurProgramme.jpg
export default async function BailleurProgramme() {
  const d = await getEcran("BailleurProgramme");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/bailleur/programmes">Programmes financés</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Santé et orientation</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Votre programme</p>
          <h1 className="m-h1">Santé et orientation</h1>
          <p className="m-sous">Programme 2026, financé par Fonds Teranga. Suivi par la Fondation M.</p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/rapports" className="m-btn">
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
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
            Télécharger le rapport
          </Link>
        </div>
      </header>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Sessions</p>
          <p className="m-big">
            14 <span style={{ fontSize: "16px", color: "var(--ink2)" }}>sur 20 prévues</span>
          </p>
          <div className="m-bar">
            <span style={{ width: "70%" }} />
          </div>
        </div>
        <div className="m-card m-kpi2">
          {d.labs.map((x, i) => (
            <p key={i} className={x.classe}>
              {x.lab}
            </p>
          ))}
        </div>
        <div className="m-card m-kpi2">
          {d.labs2.map((x, i) => (
            <p key={i} className={x.classe}>
              {x.lab}
            </p>
          ))}
        </div>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="m-card m-table-wrap" style={{ flex: "2 1 560px" }}>
          <table className="m-table">
            <caption>Dernières sessions financées</caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Université</th>
                <th scope="col">Présents</th>
                <th scope="col">Note</th>
              </tr>
            </thead>
            <tbody>
              {d.lignes.map((x, i) => (
                <tr key={i}>
                  <td>{x.date}</td>
                  <td>{x.universite}</td>
                  <td>{x.presents}</td>
                  <td className={x.classeTd}>{x.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p className="m-lab">Paroles d'étudiants</p>
            <p className="m-quote">
              Je sais maintenant que je veux faire pharmacie.<small>Anonyme, UCAD</small>
            </p>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p className="m-lab">Répartition des fonds</p>
            {d.hbars.map((x, i) => (
              <div key={i} className="m-hbar">
                <span>{x.texte}</span>
                <div className={x.classeBar}>
                  <span style={x.styleSpan} />
                </div>
                <b>{x.titre}</b>
              </div>
            ))}
            <p className="m-note">Exemples de valeurs.</p>
          </section>
        </aside>
      </div>
    </>
  );
}
