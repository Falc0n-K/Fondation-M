import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Bilan de session" };

// Maquette de référence : design/screens/universite__UnivBilan.jpg
export default async function UnivBilan() {
  const d = await getEcran("UnivBilan");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/universite/evaluations">Évaluations</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Droit et insertion</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Ce que la session a semé</p>
          <h1 className="m-h1">Bilan : droit et insertion</h1>
          <p className="m-sous">Session du 2 décembre avec Baïla Diallo. Synthèse anonyme des avis.</p>
        </div>
        <div className="m-btns">
          <button className="m-btn" type="button">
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
            Télécharger le bilan
          </button>
        </div>
      </header>
      <div className="m-kpis">
        {d.cards.map((x, i) => (
          <div key={i} className="m-card m-kpi2">
            <p className="m-lab">{x.lab}</p>
            <p className="m-big">{x.big}</p>
            <p className="m-evol">{x.evol}</p>
          </div>
        ))}
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section
          className="m-card"
          style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <p className="m-lab" style={{ marginBottom: "6px" }}>
            Répartition des notes
          </p>
          {d.hbars.map((x, i) => (
            <div key={i} className="m-hbar">
              <span>{x.texte}</span>
              <div className="m-bar">
                <span style={x.styleSpan} />
              </div>
              <b>{x.titre}</b>
            </div>
          ))}
        </section>
        <section
          className="m-card"
          style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <p className="m-lab" style={{ marginBottom: "6px" }}>
            Ce que les étudiants ont dit
          </p>
          <p className="m-quote">
            Je ne savais pas qu'un juriste pouvait travailler en entreprise.<small>Anonyme</small>
          </p>
          <p className="m-quote">
            Les cas pratiques de contrats étaient utiles.<small>Anonyme</small>
          </p>
          <p className="m-aide">Les commentaires sont relus par la Fondation avant d'être partagés.</p>
        </section>
      </div>
    </>
  );
}
