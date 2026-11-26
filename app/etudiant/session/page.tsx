import type { Metadata } from "next";
import Link from "next/link";
import { AjouterAgenda } from "@/components/liens-utiles";

export const metadata: Metadata = { title: "Page de la session" };

// Maquette de référence : design/screens/etudiant__EtuSession.jpg
export default async function EtuSession() {
  return (
    <div className="e m" style={{ flexWrap: "nowrap", padding: "0" }}>
      <div className="x" style={{ height: "844px" }}>
        <div className="x-top">
          <small>Université Gaston Berger · Fondation M</small>
          <h1>Droit et insertion : tes premiers contrats</h1>
          <p>Mercredi 2 décembre, 15 h à 17 h, amphi A, campus de Sanar.</p>
        </div>
        <div className="x-body">
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              background: "#fff",
              borderRadius: "16px",
              padding: "14px",
            }}
          >
            <img className="m-av m-av--l" src="/images/intervenants/baila.jpg" alt="Baïla Diallo" />
            <div>
              <b>Baïla Diallo</b>
              <p style={{ color: "#5b4a73", fontSize: "13px", margin: "0" }}>
                Juriste en droit social, 12 ans d'expérience
              </p>
            </div>
          </div>
          <div className="x-q">
            <b>Ce que tu vas découvrir</b>
            <small>
              Comment lire un contrat, tes droits en stage, comment il a trouvé sa voie après un premier
              échec.
            </small>
          </div>
          <div className="m-fichier">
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
              <path d="M14 3H6v18h12V7zM14 3v4h4" />
            </svg>
            <b>support-droit-social.pdf</b>
            <span style={{ fontSize: "12px", color: "#5b4a73" }}>Disponible</span>
          </div>
          <div className="m-champ">
            <label htmlFor="une-question-a-lui-poser-a-l-a">Une question à lui poser à l'avance&nbsp;?</label>
            <input id="une-question-a-lui-poser-a-l-a" className="m-in" defaultValue="Comment négocier son premier salaire ?" />
          </div>{" "}
          <Link href="/etudiant/emargement" className="x-btn">
            Je participe
          </Link>
          <AjouterAgenda titre="Droit et insertion : tes premiers contrats" debut="2026-12-02T15:00" fin="2026-12-02T16:30" lieu="Amphithéâtre B, campus de Sanar" style={{ textAlign: "center", fontWeight: 700, fontSize: 14 }} />
        </div>
      </div>
    </div>
  );
}
