import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "QR code" };

// Maquette de référence : design/screens/universite__UnivQR.jpg
export default async function UnivQR() {
  const d = await getEcran("UnivQR");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/universite/sessions/qr">Sessions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Droit et insertion</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Le jour J</p>
          <h1 className="m-h1">Droit et insertion</h1>
          <p className="m-sous">Mercredi 2 décembre, 15 h, amphithéâtre A, avec Baïla Diallo.</p>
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
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" />
            </svg>
            Plein écran
          </button>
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
            Télécharger
          </button>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        {d.boutons.map((x, i) => (
          <button key={i} role="tab" aria-selected={x.selected}>
            {x.bouton}
          </button>
        ))}
      </div>
      <div className="m-grid" style={{ alignItems: "stretch" }}>
        <section
          className="m-card"
          style={{
            flex: "1 1 520px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            padding: "40px",
          }}
        >
          <p className="m-lab">À projeter en fin de session</p>
          <h2 style={{ font: "800 34px/40px 'Schibsted Grotesk',sans-serif", textAlign: "center" }}>
            Donne ton avis en 1 minute
          </h2>
          <div className="m-qr" style={{ border: "1px solid var(--line)" }}>
            <svg width="220" height="220" viewBox="0 0 29 29" role="img" aria-label="QR code de l'évaluation">
              <rect width="29" height="29" fill="#fff" />
              <g fill="#23003f">
                <rect x="1" y="1" width="7" height="7" />
                <rect x="21" y="1" width="7" height="7" />
                <rect x="1" y="21" width="7" height="7" />
              </g>
              <g fill="#fff">
                <rect x="2" y="2" width="5" height="5" />
                <rect x="22" y="2" width="5" height="5" />
                <rect x="2" y="22" width="5" height="5" />
              </g>
              <g fill="#23003f">
                <rect x="3" y="3" width="3" height="3" />
                <rect x="23" y="3" width="3" height="3" />
                <rect x="3" y="23" width="3" height="3" />
                <path d="M10 1h2v2h-2zM13 2h2v3h-2zM10 5h3v2h-3zM16 1h3v2h-3zM17 4h2v3h-2zM10 9h2v2h-2zM13 8h3v2h-3zM18 9h2v3h-2zM21 10h3v2h-3zM25 9h3v2h-3zM1 10h3v2H1zM5 11h3v2H5zM9 13h3v3H9zM14 12h2v2h-2zM17 13h3v2h-3zM22 14h2v3h-2zM26 13h2v2h-2zM2 15h2v3H2zM6 16h2v2H6zM12 17h3v2h-3zM16 16h2v3h-2zM20 18h3v2h-3zM25 17h3v3h-3zM10 20h2v3h-2zM13 21h3v2h-3zM18 21h2v2h-2zM21 22h3v3h-3zM26 22h2v2h-2zM10 25h3v3h-3zM15 24h2v4h-2zM19 25h2v2h-2zM23 26h3v2h-3z" />
              </g>
            </svg>
          </div>
          <p style={{ fontWeight: "700", fontSize: "18px" }}>fondation-m.sn/avis/K7P2</p>
          <p className="m-aide" style={{ fontSize: "14px", textAlign: "center", maxWidth: "420px" }}>
            L'avis est anonyme. Le lien ferme 7 jours après la session.
          </p>
        </section>
        <aside style={{ flex: "0 1 340px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card m-kpi2">
            {d.labs.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.lab}
              </p>
            ))}
            <div className="m-bar m-bar--a" style={{ marginTop: "6px" }}>
              <span style={{ width: "56%" }} />
            </div>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p className="m-lab">Fermeture</p>
            <p>Mercredi 9 décembre, 15 h</p>
            <Link href="/universite/evaluations" className="m-btn m-btn--petit">
              Fermer maintenant
            </Link>
          </section>
        </aside>
      </div>
    </>
  );
}
