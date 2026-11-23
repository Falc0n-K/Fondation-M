import type { Metadata } from "next";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Évaluations" };

// Maquette de référence : design/screens/fondation__Evaluations.jpg
export default async function Evaluations() {
  const d = await getEcran("Evaluations");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">La voix des étudiants</p>
          <h1 className="m-h1">Ce que les jeunes nous disent</h1>
          <p className="m-sous">
            Avis anonymes des étudiants après chaque session. Une synthèse n'apparaît qu'à partir de 5
            réponses.
          </p>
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
            Exporter
          </button>
        </div>
      </header>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Note moyenne</p>
          <p className="m-big">
            4,6 <span style={{ fontSize: "18px", color: "var(--ink2)" }}>sur 5</span>
          </p>
          <p className="m-evol">Sur 18 sessions ce trimestre</p>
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
        <section className="m-card" style={{ flex: "2 1 560px", minWidth: "0" }}>
          <div className="m-hd">
            <p className="m-lab">Panel numérique, UCAD, 21 novembre</p>
            <span className="m-st m-ok">31 avis</span>
          </div>
          <div className="m-grid" style={{ marginTop: "12px" }}>
            <div style={{ flex: "0 0 180px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <p className="m-big">4,8</p>
              <p className="m-aide">Note moyenne</p>
            </div>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {d.hbars.map((x, i) => (
                <div key={i} className="m-hbar">
                  <span>{x.texte}</span>
                  <div className="m-bar">
                    <span style={x.styleSpan} />
                  </div>
                  <b>{x.titre}</b>
                </div>
              ))}
            </div>
          </div>
          <p className="m-lab" style={{ margin: "20px 0 10px" }}>
            Commentaires
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p className="m-quote">
              J'ai compris qu'on peut lancer un projet sans attendre la fin des études.<small>Anonyme</small>
            </p>
            <p className="m-quote">
              Très concret. J'aurais aimé plus de temps pour les questions.<small>Anonyme</small>
            </p>
          </div>
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: "8px" }}>
              Par session
            </p>
            {d.lignes.map((x, i) => (
              <div key={i} className="m-ligne">
                <p className="m-n">{x.n}</p>
                <p className={x.classeP}>{x.s}</p>
              </div>
            ))}
          </section>
          <section className="m-card m-vide" style={{ padding: "28px 20px" }}>
            <span className="m-ico">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <b>UT, conférence numérique</b>
            <p>
              3 avis sur 5 nécessaires. La synthèse s'affichera dès le cinquième, pour protéger l'anonymat.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
