import type { Metadata } from "next";

export const metadata: Metadata = { title: "Étudiant : page de la session (mobile)" };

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
            <label>Une question à lui poser à l'avance&nbsp;?</label>
            <input className="m-in" defaultValue="Comment négocier son premier salaire ?" />
          </div>{" "}
          <a href="#" className="x-btn">
            Je participe
          </a>
          <a href="#" style={{ textAlign: "center", fontWeight: "700", fontSize: "14px" }}>
            Ajouter à mon agenda
          </a>
        </div>
      </div>
    </div>
  );
}
