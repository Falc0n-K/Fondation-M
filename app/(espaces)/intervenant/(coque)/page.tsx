import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Accueil intervenant" };

// Maquette de référence : design/screens/intervenant__IntAccueil.jpg
export default async function IntAccueil() {
  const d = await getEcran("IntAccueil");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bienvenue Monsieur Diallo, merci pour votre engagement au quotidien</h1>
          <p className="m-sous">Grâce à vous, 312 étudiants ont découvert votre métier depuis mars.</p>
        </div>
        <div className="m-btns">
          <Link href="/intervenant/propositions/proposer" className="m-btn m-btn--accent">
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
            Proposer une intervention
          </Link>
        </div>
      </header>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
        <h2 className="m-sec-t">
          Voici vos chiffres impactants pour la jeunesse<small>Chaque session laisse une trace. Merci.</small>
        </h2>
        <Link href="/intervenant/partager" className="m-btn m-btn--plein">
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
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          Partager mes chiffres
        </Link>
      </div>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Propositions</p>
          <div className="m-kpi" style={{ marginTop: "4px" }}>
            <span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
              À répondre
            </span>
            <b>2</b>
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
      <div className="m-grid">
        <section className="m-card" style={{ flex: "2 1 520px", minWidth: "0" }}>
          <div className="m-hd">
            <p className="m-lab">Des étudiants vous attendent</p>
            <Link href="/intervenant/propositions" className="m-btn m-btn--petit">
              Tout voir
            </Link>
          </div>
          <div className="m-ligne">
            <span className="m-av  ">UC</span>
            {d.ns.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.n}
              </p>
            ))}
            <Link href="/intervenant/propositions" className="m-btn m-btn--petit">
              Répondre
            </Link>
          </div>
          <div className="m-ligne">
            <span className="m-av m-av--j ">UA</span>
            {d.ns2.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.n}
              </p>
            ))}
            <Link href="/intervenant/propositions" className="m-btn m-btn--petit">
              Répondre
            </Link>
          </div>
        </section>
        <section className="m-card m-insight" style={{ flex: "1 1 320px" }}>
          <p className="m-lab">Votre prochaine rencontre</p>
          <div
            className="m-rows"
            style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "16px" }}
          >
            <b style={{ font: "800 20px/26px 'Schibsted Grotesk',sans-serif" }}>Droit et insertion</b>{" "}
            <div className="m-meta" style={{ flexDirection: "column", gap: "8px" }}>
              <span>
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
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                Mercredi 2 décembre, 15 h
              </span>
              <span>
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
                  <path d="M3 9l9-5 9 5-9 5zM7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5" />
                </svg>
                Université Gaston Berger
              </span>
              <span>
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
                  <circle cx="9" cy="9" r="3" />
                  <circle cx="17" cy="9" r="2.5" />
                  <path d="M3 20c.6-3 3-5 6-5s5.4 2 6 5M15 15.5c2.6 0 4.6 1.6 5.2 4.5" />
                </svg>
                45 étudiants de licence 3
              </span>
            </div>{" "}
            <Link href="/intervenant/propositions" className="m-btn m-btn--petit">
              Voir les détails
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
