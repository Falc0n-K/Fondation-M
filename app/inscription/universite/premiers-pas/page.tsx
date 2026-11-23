import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université 5/5 : premiers pas" };

// Maquette de référence : design/screens/onboarding__InscUniv5.jpg
export default async function InscUniv5() {
  const d = await getEcran("InscUniv5");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/foule1.jpg)", backgroundPosition: "center 40%" }}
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
          <h2>Bienvenue, Moussa. Le premier fil est posé.</h2>
          <p>
            Votre espace est prêt. Trois gestes suffisent pour offrir une première rencontre à vos étudiants.
          </p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Compte activé</span>
          <Link href="/universite">Passer et aller à l'accueil</Link>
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
          <h1>Par où commencer&nbsp;?</h1>
          <p>Chaque action ouvre la bonne page de votre espace.</p>
        </div>
        <div className="a-form">
          <div className="a-todo">
            <Link href="/universite/demandes/nouvelle">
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
                  <path d="M4 4h16v12H8l-4 4z" />
                </svg>
              </i>
              <span>
                <b>Faire une première demande</b>
                <small>Un thème, une promotion, une date.</small>
              </span>
              <em>3 min</em>
            </Link>
            <Link href="/universite/proposer">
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
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </i>
              <span>
                <b>Proposer un intervenant de votre réseau</b>
                <small>Un ancien, un partenaire, un enseignant vacataire.</small>
              </span>
              <em>2 min</em>
            </Link>
            <Link href="/universite/intervenants">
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
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.6 3.5 5.2" />
                </svg>
              </i>
              <span>
                <b>Découvrir les tisseurs de destin</b>
                <small>Les profils validés, près de votre campus.</small>
              </span>
              <em>1 min</em>
            </Link>
          </div>
          <div className="a-actions">
            <span />
            <Link href="/universite" className="a-btn a-btn--a">
              Accéder à mon espace
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
