import type { Metadata } from "next";

export const metadata: Metadata = { title: "Merci" };

// Maquette de référence : design/screens/etudiant__EtuMerci.jpg
export default async function EtuMerci() {
  return (
    <div className="e m" style={{ flexWrap: "nowrap" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          font: "800 17px/22px 'Schibsted Grotesk',sans-serif",
          padding: "4px 4px 20px",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
          <g stroke="#c9400c" strokeWidth="2.4" strokeLinecap="round">
            <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
          </g>
        </svg>
        Fondation M
      </header>
      <main
        style={{
          flex: "1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "20px",
          textAlign: "center",
          alignItems: "center",
        }}
      >
        <span className="m-ico" style={{ width: "72px", height: "72px", background: "#fbe9e1" }}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c9400c"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>{" "}
        <h1 style={{ font: "800 30px/34px 'Schibsted Grotesk',sans-serif" }}>Merci pour ton avis</h1>
        <p style={{ color: "var(--ink2)", fontSize: "16px", lineHeight: "24px", maxWidth: "300px" }}>
          Il aide la Fondation à choisir les prochains intervenants. Il reste anonyme.
        </p>
        <div
          className="m-card"
          style={{
            padding: "18px",
            textAlign: "left",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <p className="m-lab">Envie d'aller plus loin&nbsp;?</p>
          <p>Parle de ton projet avec le service d'orientation de ton université.</p>
        </div>
      </main>
      <p className="m-aide" style={{ textAlign: "center" }}>
        Tu peux fermer cette page.
      </p>
    </div>
  );
}
