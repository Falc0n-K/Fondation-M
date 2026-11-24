import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Intervenant 5/5 : premiers pas" };

// Maquette de référence : design/screens/onboarding__InscInt5.jpg
export default async function InscInt5() {
  const d = await getEcran("InscInt5");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/intervenants/baila.jpg)", backgroundPosition: "center 20%" }}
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
          <small>Bienvenue</small>
          <h2>Bienvenue, Monsieur Diallo. Merci pour votre engagement.</h2>
          <p>Votre profil est validé. Des étudiants attendent déjà de vous entendre.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Profil validé</span>
          <Link href="/intervenant">Passer et aller à l'accueil</Link>
        </div>
        <div className="a-prog" aria-label="Progression">
          <ol>
            {d.elements.map((x, i) => (
              <li key={i} data-e={x.dE}>
                {x.texte}
              </li>
            ))}
          </ol>
          <p>Dernière étape : vos premiers pas</p>
        </div>
        <div className="a-head">
          <h1>Trois gestes pour bien démarrer</h1>
          <p>Chaque action ouvre la bonne page de votre espace.</p>
        </div>
        <div className="a-form">
          <div className="a-todo">
            <Link href="/intervenant/profil">
              <i>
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
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
                </svg>
              </i>
              <span>
                <b>Compléter votre profil</b>
                <small>Une photo et trois lignes sur votre parcours.</small>
              </span>
              <em>2 min</em>
            </Link>
            <Link href="/intervenant/propositions">
              <i>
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
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                </svg>
              </i>
              <span>
                <b>Répondre à votre première proposition</b>
                <small>UCAD, droit du travail, 18 décembre.</small>
              </span>
              <em>1 min</em>
            </Link>
            <Link href="/intervenant/sessions">
              <i>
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
                  <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
                </svg>
              </i>
              <span>
                <b>Préparer un support pour les étudiants</b>
                <small>Facultatif, partagé avant la session.</small>
              </span>
              <em>5 min</em>
            </Link>
          </div>
          <div className="a-actions">
            <span />
            <Link href="/intervenant" className="a-btn a-btn--a">
              Accéder à mon espace
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
