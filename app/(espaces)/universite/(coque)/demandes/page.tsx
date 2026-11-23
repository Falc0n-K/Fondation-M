import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Suivi de demande" };

// Maquette de référence : design/screens/universite__UnivDemandeDetail.jpg
export default async function UnivDemandeDetail() {
  const d = await getEcran("UnivDemandeDetail");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/universite">Mes demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Atelier CV et entretien</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Suivi de votre demande</p>
          <h1 className="m-h1">Atelier CV et entretien</h1>
          <p className="m-sous">Demande 0151, envoyée le 6 novembre.</p>
        </div>
        <div className="m-btns">
          <Link href="/universite" className="m-btn">
            Annuler la demande
          </Link>
        </div>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 560px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section
            className="m-card"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              border: "2px solid var(--accent)",
            }}
          >
            <div className="m-hd">
              <p className="m-lab">La Fondation vous propose</p>
              <span className="m-st m-alerte">À confirmer</span>
            </div>
            <div className="m-pc-top">
              <img
                className="m-av m-av--t m-av--l"
                src="/images/intervenants/rokhaya.jpg"
                alt="Rokhaya Gueye"
              />
              <div>
                <b>Rokhaya Gueye</b>
                <span>Directrice des ressources humaines, 15 sessions, note 4,9 sur 5</span>
              </div>
            </div>
            <div className="m-tags">
              <span className="m-tag">CV et entretien</span>
              <span className="m-tag">Insertion</span>
            </div>
            <dl className="m-dl">
              <dt>Date proposée</dt>
              <dd>Jeudi 14 janvier, 10 h</dd>
              <dt>Format</dt>
              <dd>Atelier, 25 étudiants</dd>
            </dl>
            <div className="m-btns">
              <button className="m-btn" type="button">
                Demander un autre créneau
              </button>
              <Link href="/universite/sessions/qr" className="m-btn m-btn--accent">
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
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                Confirmer la session
              </Link>
            </div>
            <p className="m-aide">Merci de répondre avant le 15 novembre, 18 h.</p>
          </section>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: "12px" }}>
              Votre demande
            </p>
            <dl className="m-dl">
              <dt>Thème</dt>
              <dd>Atelier CV et entretien</dd>
              <dt>Public</dt>
              <dd>Petit groupe, 25 places</dd>
              <dt>Souhait</dt>
              <dd>Janvier, en matinée</dd>
            </dl>
          </section>
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: "16px" }}>
              Historique
            </p>
            <ol className="m-frise">
              {d.elements.map((x, i) => (
                <li key={i} data-e={x.dE}>
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </li>
              ))}
            </ol>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">Écrire à la Fondation</p>
            <textarea
              className="m-in"
              aria-label="Message à la Fondation"
              placeholder="Une question sur cette demande"
            />
            <button className="m-btn m-btn--petit" type="button">
              Envoyer le message
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}
