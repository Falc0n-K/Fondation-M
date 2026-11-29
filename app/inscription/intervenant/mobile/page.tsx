import type { Metadata } from "next";
import Link from "next/link";
import { BienvenueTisseur } from "@/components/inscription/candidature";

export const metadata: Metadata = { title: "Premiers pas" };

// Maquette de référence : design/screens/onboarding__OnbIntMobile.jpg
export default async function OnbIntMobile() {
  return (
    <div className="e m" style={{ flexWrap: "nowrap", padding: "0" }}>
      <div className="om">
        <div
          className="om-ph"
          style={{ backgroundImage: "url(/images/intervenants/baila.jpg)", backgroundPosition: "center 20%" }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              font: "800 17px Schibsted Grotesk,sans-serif",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
              <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
              </g>
            </svg>
            Fondation M
          </span>
          <div>
            <small>Bienvenue</small>
            <h1>
              <BienvenueTisseur />
            </h1>
          </div>
        </div>
        <div className="om-b">
          <div className="om-prog">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <p style={{ fontSize: "12px", color: "#5b4a73", margin: "0" }}>Dernière étape : vos premiers pas</p>
          <p style={{ font: "800 20px/24px Schibsted Grotesk,sans-serif", margin: "0" }}>
            Trois gestes pour bien démarrer
          </p>{" "}
          <Link href="/intervenant/profil" className="om-t">
            <i>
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
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
              </svg>
            </i>
            <span>
              <b>Compléter votre profil</b>
              <small>Une photo et trois lignes</small>
            </span>
            <em>2 min</em>
          </Link>{" "}
          <Link href="/intervenant/propositions" className="om-t">
            <i>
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
            </i>
            <span>
              <b>Répondre à votre proposition</b>
              <small>UCAD, droit du travail, 18 déc.</small>
            </span>
            <em>1 min</em>
          </Link>{" "}
          <Link href="/intervenant/supports" className="om-t">
            <i>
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
                <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
              </svg>
            </i>
            <span>
              <b>Préparer un support</b>
              <small>Facultatif, avant la session</small>
            </span>
            <em>5 min</em>
          </Link>{" "}
          <Link href="/intervenant/mobile" className="om-btn">
            Accéder à mon espace
          </Link>
        </div>
      </div>
    </div>
  );
}
