import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { PartagerLien } from "@/components/liens-utiles";

export const metadata: Metadata = { title: "Lien de la session pour les étudiants" };

// Maquette de référence : design/screens/universite__UnivLienSession.jpg
export default async function UnivLienSession() {
  const d = await getEcran("UnivLienSession");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Avant le jour J</p>
          <h1 className="m-h1">Partagez la session avec vos étudiants</h1>
          <p className="m-sous">
            Les étudiants découvrent l'intervenant, téléchargent le support, posent leurs questions et
            s'inscrivent.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/universite/sessions/emargement" className="m-btn m-btn--accent">
            Lancer l'émargement
          </Link>
        </div>
      </header>
      <div className="l-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <p className="m-lab">Le lien de la session</p>
            <div className="l-link">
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
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
              <span>fondation-m.sn/s/ugb-droit-2dec</span>
              <button className="m-btn m-btn--plein" type="button">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="8" y="8" width="13" height="13" rx="2" />
                  <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                </svg>
                Copier
              </button>
            </div>
            <div className="l-share">
              <PartagerLien texte="Votre session avec la Fondation M : inscrivez-vous et venez avec vos questions." url="https://fondation-m.vercel.app/etudiant/session" canaux={["WhatsApp", "E-mail", "SMS"]} />
              <Link href="/universite/sessions/qr" className="m-btn">
                <svg
                  width="14"
                  height="14"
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
                QR code à afficher
              </Link>
            </div>
          </div>
          <div className="m-kpis">
            <div className="m-card m-kpi2">
              <p className="m-lab">Vues</p>
              <p className="m-big">214</p>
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
          <div className="m-card">
            <p className="m-lab" style={{ marginBottom: "6px" }}>
              Les questions des étudiants
            </p>
            {d.qs.map((x, i) => (
              <div key={i} className="l-q">
                {x.q}
                <small>{x.detail}</small>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="m-lab" style={{ marginBottom: "10px" }}>
            Ce que voient les étudiants
          </p>
          <div className="l-phone">
            <div className="x" style={{ height: "760px" }}>
              <div className="x-top">
                <small>Université Gaston Berger · Fondation M</small>
                <p className="x-titre" role="presentation">Droit et insertion : tes premiers contrats</p>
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
                <span className="x-btn" aria-hidden="true">
                  Je participe
                </span>
                <span style={{ textAlign: "center", fontWeight: "700", fontSize: "14px" }} aria-hidden="true">
                  Ajouter à mon agenda
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
