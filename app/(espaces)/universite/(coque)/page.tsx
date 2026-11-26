import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Accueil université" };

// Maquette de référence : design/screens/universite__UnivAccueil.jpg
export default async function UnivAccueil() {
  const d = await getEcran("UnivAccueil");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Moussa, merci d'ouvrir vos amphis aux parcours réels</h1>
          <p className="m-sous">
            Université Gaston Berger, Saint-Louis. Vos étudiants ont rencontré 6 professionnels ce trimestre.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/universite/intervenants" className="m-btn">
            Voir les intervenants
          </Link>
          <Link href="/universite/demandes/nouvelle" className="m-btn m-btn--accent">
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
            Demander un intervenant
          </Link>
        </div>
      </header>
      <h2 className="m-sec-t">
        Ce que vos étudiants ont vécu cette année
        <small>
          Chaque chiffre, ce sont des jeunes qui repartent avec une idée plus claire de leur avenir.
        </small>
      </h2>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Demandes en cours</p>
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
                <path d="M4 4h16v12H8l-4 4z" />
              </svg>
              En cours
            </span>
            <b>3</b>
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
            <p className="m-lab">Mes demandes</p>
            <Link href="/universite/demandes" className="m-btn m-btn--petit">
              Tout voir
            </Link>
          </div>
          {d.lignes.map((x, i) => (
            <div key={i} className="m-ligne">
              <span className={x.classeAv}>{x.av}</span>
              <p className="m-n">{x.n}</p>
              <p className="m-t">{x.t}</p>
              <p className={x.classeP}>{x.s}</p>
              <Link href="/universite/demandes" className="m-btn m-btn--petit">
                {x.btn}
              </Link>
            </div>
          ))}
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
                  <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                Amphithéâtre A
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
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
                </svg>
                Baïla Diallo, juriste
              </span>
            </div>
            <div className="m-btns">
              <Link href="/universite/sessions/qr" className="m-btn m-btn--petit">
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
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" />
                </svg>
                Afficher le QR code
              </Link>
              <Link href="/universite/sessions/emargement" className="m-btn m-btn--petit">
                Émargement
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
