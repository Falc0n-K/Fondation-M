import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université 3/5 : justificatif" };

// Maquette de référence : design/screens/onboarding__InscUniv3.jpg
export default async function InscUniv3() {
  const d = await getEcran("InscUniv3");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/etu_homme.jpg)", backgroundPosition: "center 30%" }}
      >
        <Link href="/" className="a-logo">
          <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden="true">
            <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
            </g>
          </svg>
          Fondation M
        </Link>
        <div className="a-say">
          <small>Pour les universités</small>
          <h2>La confiance se tisse dès le premier jour.</h2>
          <p>Un document suffit pour que la Fondation confirme votre rôle au sein de l'université.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/connexion">Enregistrer et finir plus tard</Link>
        </div>
        <div className="a-prog" aria-label="Progression">
          <ol>
            {d.elements.map((x, i) => (
              <li key={i} data-e={x.dE}>
                {x.texte}
              </li>
            ))}
          </ol>
          <p>Étape 3 sur 5 · environ 4 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Votre justificatif</h1>
          <p>Une lettre de mission, une attestation ou une carte professionnelle.</p>
        </div>
        <div className="a-form">
          <div className="a-depot">
            <span>
              <b>Déposer un document</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>PDF ou image, 10 Mo maximum</small>
            </span>
            <span className="a-btn" style={{ height: "42px" }}>
              Choisir un fichier
            </span>
          </div>
          <div className="a-file">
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
              <path d="M14 3H6v18h12V7zM14 3v4h4" />
            </svg>
            <b>attestation-referent.pdf</b>
            <small style={{ color: "var(--ink2)" }}>320 Ko</small>
            <button type="button" className="s-lien-bouton" style={{ fontWeight: 700 }}>
              Retirer le fichier
            </button>
          </div>
          <div className="a-box">
            <b>La charte des universités partenaires</b>
            <ul>
              {d.elements2.map((x, i) => (
                <li key={i}>{x.texte}</li>
              ))}
            </ul>
          </div>
          <label className="a-check">
            <input type="checkbox" defaultChecked />
            <span>J'accepte la charte des universités partenaires.</span>
          </label>
          <div className="a-actions">
            <Link href="/inscription/universite/referent" className="a-btn a-btn--t">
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
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              Retour
            </Link>
            <Link href="/inscription/universite/validation" className="a-btn a-btn--a">
              Envoyer mon inscription
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
