import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Proposition" };

// Maquette de référence : design/screens/intervenant__IntProposition.jpg
export default async function IntProposition() {
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/intervenant/propositions">Propositions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">UCAD, droit du travail</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Une université a besoin de vous</p>
          <h1 className="m-h1">Droit du travail : vos premiers contrats</h1>
          <p className="m-sous">Proposition de la Fondation, reçue le 12 novembre.</p>
        </div>
      </header>
      <div className="m-delai" style={{ alignSelf: "flex-start" }}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#c9400c"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        Merci de répondre sous 36 h
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section
          className="m-card"
          style={{ flex: "2 1 560px", display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <p className="m-lab">La session</p>
          <dl className="m-dl">
            <dt>Université</dt>
            <dd>Université Cheikh Anta Diop, faculté des sciences juridiques</dd>
            <dt>Date</dt>
            <dd>Vendredi 18 décembre, 10 h à 12 h</dd>
            <dt>Lieu</dt>
            <dd>Salle 204, campus de Dakar</dd>
            <dt>Public</dt>
            <dd>60 étudiants de master 1</dd>
            <dt>Format</dt>
            <dd>Conférence suivie de questions</dd>
          </dl>
          <hr className="m-sep" />
          <p className="m-lab">Le mot de la Fondation</p>
          <p className="m-quote">
            Les étudiants préparent leurs stages. Ils aimeraient comprendre ce qu'on signe vraiment au premier
            emploi.<small>Awa Diop, coordination</small>
          </p>
          <hr className="m-sep" />
          <div className="m-btns" style={{ justifyContent: "flex-end" }}>
            <Link href="/intervenant/sessions" className="m-btn">
              Décliner
            </Link>
            <Link href="/intervenant/sessions" className="m-btn">
              Proposer une autre date
            </Link>
            <Link href="/intervenant/sessions" className="m-btn m-btn--accent">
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
              Accepter la session
            </Link>
          </div>
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="m-info">
            <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
              <g stroke="#c9400c" strokeWidth="2.4" strokeLinecap="round">
                <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
              </g>
            </svg>
            <div>
              <b>La Fondation organise tout</b>
              <p>
                Elle gère le contact avec l'université, la salle et le suivi. Merci de ne pas partager vos
                coordonnées avec les étudiants.
              </p>
            </div>
          </div>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p className="m-lab">Documents</p>
            <div className="m-fichier">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5b4a73"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 3H6v18h12V7zM14 3v4h4" />
              </svg>
              <b>programme-master1.pdf</b>
              <span className="m-aide">0,8 Mo</span>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
