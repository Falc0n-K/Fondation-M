import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "École : annuler ou reprogrammer une session" };

// Maquette de référence : design/screens/ecole__EcoleAnnuler.jpg
export default async function EcoleAnnuler() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Préparer la rencontre</p>
          <h1 className="m-h1">Vos sessions à venir</h1>
          <p className="m-sous">Rappel J-2 : transmettez la convocation à vos élèves.</p>
        </div>
      </header>
      <div style={{ position: "relative", flex: "1", minHeight: "640px" }}>
        <div className="an-bg">
          <div
            className="rv-it"
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "16px",
              display: "flex",
              gap: "14px",
              alignItems: "center",
            }}
          >
            <img
              src="/images/intervenants/baila.jpg"
              alt="Baïla Diallo"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center 20%",
                flex: "none",
              }}
            />
            <b>Le droit, un métier pour qui&nbsp;?</b>
          </div>
        </div>
        <div className="an-ov" style={{ borderRadius: "20px" }}>
          <div className="an-m" role="dialog" aria-label="Annuler ou reprogrammer">
            <div className="x-who">
              <img
                src="/images/intervenants/baila.jpg"
                alt="Baïla Diallo"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "center 20%",
                  flex: "none",
                }}
              />
              <span>
                <b>Le droit, un métier pour qui&nbsp;?</b>
                <small>Jeudi 3 décembre, 10 h, avec Baïla Diallo · 32 élèves</small>
              </span>
            </div>
            <h2>Que souhaitez-vous faire&nbsp;?</h2>
            <div className="m-pills">
              <button aria-pressed="true">Reprogrammer</button>
              <button>Annuler</button>
            </div>
            <div className="m-champ">
              <label>Motif (obligatoire)</label>
              <select className="m-in">
                <option>Choisissez un motif</option>
                <option>Examen ou devoir surveillé</option>
                <option>Grève ou fermeture de l'établissement</option>
                <option>Salle indisponible</option>
                <option>Trop peu d'élèves disponibles</option>
                <option>Autre</option>
              </select>
            </div>
            <div className="m-champ">
              <label>Précisions</label>
              <textarea
                className="m-in"
                style={{ minHeight: "80px" }}
                defaultValue="Un devoir commun de mathématiques a été placé le même jour."
              />
            </div>
            <div className="m-champ">
              <label>Nouveau créneau proposé</label>
              <select className="m-in">
                <option>Samedi 5 décembre, 9 h (libre pour Baïla Diallo)</option>
                <option>Jeudi 10 décembre, 10 h</option>
                <option>Laisser la Fondation proposer</option>
              </select>
            </div>
            <div className="m-info" style={{ padding: "12px 14px" }}>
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
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v6M12 7.5v.01" />
              </svg>
              <p style={{ fontSize: "13px" }}>
                La Fondation reçoit votre demande et prévient Baïla Diallo. À moins de 48 h, l'annulation est
                signalée comme tardive.
              </p>
            </div>
            <div className="m-btns" style={{ justifyContent: "flex-end" }}>
              <Link href="/ecole/sessions" className="m-btn">
                Retour
              </Link>
              <Link href="/ecole/sessions" className="m-btn m-btn--accent">
                Envoyer la demande
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
