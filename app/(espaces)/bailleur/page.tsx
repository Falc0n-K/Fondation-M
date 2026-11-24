import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Tableau de bord bailleur" };

// Maquette de référence : design/screens/beta__BailleurAccueil.jpg
export default async function BailleurAccueil() {
  const d = await getEcran("BailleurAccueil");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Binta, voici ce que votre soutien fait naître</h1>
          <p className="m-sous">L'impact des programmes financés par Fonds Teranga, en temps réel.</p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/demandes/nouvelle" className="m-btn">
            Demander une visite
          </Link>
          <Link href="/bailleur/demandes/nouvelle" className="m-btn m-btn--accent">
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
            Nouvelle demande
          </Link>
        </div>
      </header>
      <h2 className="m-sec-t">
        Ce que votre soutien a rendu possible
        <small>Derrière ces chiffres, des jeunes qui ont rencontré un métier.</small>
      </h2>
      <div className="m-kpis">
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
        <div className="m-card m-kpi2">
          <p className="m-lab">Budget engagé</p>
          <p className="m-big">62 %</p>
          <div className="m-bar m-bar--a" style={{ marginTop: "4px" }}>
            <span style={{ width: "62%" }} />
          </div>
        </div>
        <div className="m-card m-kpi2">
          {d.labs3.map((x, i) => (
            <p key={i} className={x.classe}>
              {x.lab}
            </p>
          ))}
        </div>
      </div>
      <div className="m-grid">
        <section className="m-card m-chart" style={{ flex: "2 1 560px" }}>
          <h3>Jeunes touchés par trimestre</h3>{" "}
          <svg viewBox="0 0 600 200" role="img" aria-label="Jeunes touchés : T1 120, T2 260, T3 310, T4 430">
            <g stroke="#ece8f0">
              <path d="M40 170H590M40 120H590M40 70H590M40 20H590" />
            </g>
            <g textAnchor="end">
              <text x="32" y="173">
                0
              </text>
              <text x="32" y="123">
                150
              </text>
              <text x="32" y="73">
                300
              </text>
              <text x="32" y="23">
                450
              </text>
            </g>
            <path d="M90 130L250 83.3L410 66.7L570 26.7V170H90Z" fill="#c9400c" fillOpacity=".1" />
            <path
              d="M90 130L250 83.3L410 66.7L570 26.7"
              fill="none"
              stroke="#c9400c"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g fill="#fff" stroke="#c9400c" strokeWidth="2">
              <circle cx="90" cy="130" r="4" />
              <circle cx="250" cy="83.3" r="4" />
              <circle cx="410" cy="66.7" r="4" />
              <circle cx="570" cy="26.7" r="4" />
            </g>
            <g textAnchor="middle">
              <text x="90" y="190">
                T1
              </text>
              <text x="250" y="190">
                T2
              </text>
              <text x="410" y="190">
                T3
              </text>
              <text x="570" y="190">
                T4
              </text>
            </g>
          </svg>
          <p className="m-note">Exemples de valeurs, pas des mesures.</p>
        </section>
        <section className="m-card" style={{ flex: "1 1 320px" }}>
          <p className="m-lab" style={{ marginBottom: "8px" }}>
            Vos programmes
          </p>
          {d.lignes.map((x, i) => (
            <div key={i} className="m-ligne">
              <p className="m-n">{x.n}</p>
              <p className={x.classeP}>{x.s}</p>
              <Link href={x.lien ?? "#"} className="m-btn m-btn--petit">
                {x.btn}
              </Link>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
