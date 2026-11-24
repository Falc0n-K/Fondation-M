import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université 4/5 : validation" };

// Maquette de référence : design/screens/onboarding__InscUniv4.jpg
export default async function InscUniv4() {
  const d = await getEcran("InscUniv4");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/mer2.jpg)", backgroundPosition: "center 60%" }}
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
          <small>Merci</small>
          <h2>Votre université rejoint le tissage.</h2>
          <p>Pendant que nous vérifions votre profil, vous pouvez déjà préparer votre première demande.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/">Revenir au site</Link>
        </div>
        <div className="a-prog" aria-label="Progression">
          <ol>
            {d.elements.map((x, i) => (
              <li key={i} data-e={x.dE}>
                {x.texte}
              </li>
            ))}
          </ol>
          <p>Étape 4 sur 5 · environ 4 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Merci, Moussa. Nous vérifions votre profil.</h1>
          <p>La Fondation vous répond sous 48 à 72 h, par e-mail.</p>
        </div>
        <div className="a-form">
          <ol className="a-tl">
            {d.elements2.map((x, i) => (
              <li key={i} data-e={x.dE}>
                <b>{x.titre}</b>
                <small>{x.detail}</small>
              </li>
            ))}
          </ol>
          <div className="a-box" style={{ flexDirection: "row", gap: "12px" }}>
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
            <p style={{ color: "var(--ink2)" }}>
              Vous connaissez un professionnel qui aimerait intervenir ? Vous pourrez le proposer depuis votre
              espace.
            </p>
          </div>
          <div className="a-actions">
            <span />
            <Link href="/inscription/universite/premiers-pas" className="a-btn a-btn--i">
              Voir la suite (compte validé)
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
