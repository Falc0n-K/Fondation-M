import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Étudiant : présence confirmée (mobile)" };

// Maquette de référence : design/screens/etudiant__EtuEmargementOk.jpg
export default async function EtuEmargementOk() {
  return (
    <div className="e m" style={{ flexWrap: "nowrap", padding: "0" }}>
      <div className="x">
        <div className="x-top">
          <small>Émargement</small>
          <h1>Droit et insertion</h1>
          <p>Mercredi 2 décembre, 15 h, amphi A.</p>
        </div>
        <div className="x-body">
          <div className="x-ok">
            <i>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </i>
            <h2>C'est noté, Awa.</h2>
            <p>Ta présence est enregistrée à 15 h 02. Profite bien de la rencontre.</p>
          </div>
          <div className="m-info" style={{ marginTop: "12px" }}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.5v.01" />
            </svg>
            <div>
              <b>À la fin de la session</b>
              <p>Tu pourras noter l'intervenant et dire ce que tu as appris, en deux minutes.</p>
            </div>
          </div>{" "}
          <Link href="/etudiant/evaluation" className="x-btn x-btn--w">
            Voir le support de la session
          </Link>
        </div>
      </div>
    </div>
  );
}
