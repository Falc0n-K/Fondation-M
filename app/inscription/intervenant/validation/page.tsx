import type { Metadata } from "next";
import { FinaliserCandidature } from "@/components/inscription/candidature";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Intervenant 4/5 : validation" };

// Maquette de référence : design/screens/onboarding__InscInt4.jpg
export default async function InscInt4() {
  const d = await getEcran("InscInt4");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/mer3.jpg)", backgroundPosition: "center 60%" }}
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
          <h2>Merci. Votre fil compte déjà.</h2>
          <p>
            La Fondation rencontre chaque tisseur avant sa première session. C'est notre façon de prendre soin
            des étudiants.
          </p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Candidature tisseur de destin</span>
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
          <p>Étape 4 sur 5 · environ 6 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Votre candidature est entre de bonnes mains.</h1>
          <FinaliserCandidature />
          <p>La Fondation vous répond sous 48 à 72 h et vous propose un court échange.</p>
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
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            <p style={{ color: "var(--ink2)" }}>
              Choisissez dès maintenant un créneau pour l'échange :{" "}
              <b style={{ color: "var(--ink)" }}>mercredi 18 novembre, 10 h</b> est disponible.
            </p>
          </div>
          <div className="a-actions">
            <span />
            <Link href="/inscription/intervenant/premiers-pas" className="a-btn a-btn--i">
              Voir la suite (profil validé)
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
