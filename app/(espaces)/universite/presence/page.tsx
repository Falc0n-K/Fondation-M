import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Feuille de présence" };

// Maquette de référence : design/screens/universite__UnivPresence.jpg
export default async function UnivPresence() {
  const d = await getEcran("UnivPresence");
  return (
    <div className="e m" style={{ flexWrap: "nowrap" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px", padding: "4px 0 16px" }}>
        <button className="m-btn m-btn--petit" type="button" aria-label="Retour">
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
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <div>
          <p className="m-lab">Droit et insertion</p>
          <h1 style={{ font: "inherit", fontWeight: 700, margin: 0 }}>Feuille de présence, mercredi 2 déc., 15 h</h1>
        </div>
      </header>
      <main style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", minHeight: "0" }}>
        <div
          className="m-card"
          style={{ padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <div>
            <p className="m-lab">Présents</p>
            <p className="m-big" style={{ fontSize: "28px" }}>
              43 <span style={{ fontSize: "15px", color: "var(--ink2)" }}>sur 45</span>
            </p>
          </div>
          <span className="m-st m-doux">2 absents</span>
        </div>
        <p className="m-aide">Tout le monde est coché par défaut. Décochez seulement les absents.</p>{" "}
        <label className="m-search" style={{ minWidth: "0" }}>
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
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input type="search" aria-label="Chercher un étudiant" placeholder="Chercher un nom" />
        </label>{" "}
        <div className="m-card" style={{ padding: "4px 16px", overflow: "hidden", flex: "1" }}>
          {d.checks.map((x, i) => (
            <label key={i} className="m-check">
              <input type="checkbox" defaultChecked={x.checked} />
              <span>{x.texte}</span>
              <small className="m-aide">{x.aide}</small>
            </label>
          ))}
        </div>{" "}
        <Link
          href="/universite"
          className="m-btn m-btn--accent"
          style={{ height: "52px", justifyContent: "center", width: "100%", fontSize: "15px" }}
        >
          Enregistrer la présence
        </Link>
      </main>
    </div>
  );
}
