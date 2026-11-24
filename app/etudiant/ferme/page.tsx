import type { Metadata } from "next";

export const metadata: Metadata = { title: "Lien fermé" };

// Maquette de référence : design/screens/etudiant__EtuFerme.jpg
export default async function EtuFerme() {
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
        <span className="m-ico" style={{ width: "72px", height: "72px" }}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </span>{" "}
        <h1 style={{ font: "800 28px/32px 'Schibsted Grotesk',sans-serif" }}>
          Les avis sont fermés pour cette session
        </h1>
        <p style={{ color: "var(--ink2)", fontSize: "16px", lineHeight: "24px", maxWidth: "300px" }}>
          On recueille les avis pendant 7 jours après la session. Celle du 2 décembre est terminée.
        </p>
        <p className="m-aide">Une question ? Demande au service d'orientation de ton université.</p>
      </main>
    </div>
  );
}
