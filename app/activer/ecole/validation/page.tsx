import type { Metadata } from "next";
import { FinaliserActivation } from "@/components/fondation/activation";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Activer son compte 3/3, validation" };

// Maquette de référence : design/screens/onboarding__EcoleActiv3.jpg
export default async function EcoleActiv3() {
  const d = await getEcran("EcoleActiv3");
  return (
    <div className="a">
      <FinaliserActivation />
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
          <small>Merci</small>
          <h2>Votre établissement rejoint le tissage.</h2>
          <p>La Fondation vérifie votre profil. En attendant, vous pouvez déjà enregistrer vos élèves.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Activation du compte</span>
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
          <p>Étape 3 sur 3</p>
        </div>
        <div className="a-head">
          <h1>Merci, Madame Lemare.</h1>
          <p>La Fondation valide votre établissement sous 48 h. Vous recevez un e-mail dès que c'est fait.</p>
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
          <div className="a-actions">
            <span />
            <Link href="/ecole/eleves" className="a-btn a-btn--a">
              Enregistrer mes élèves dès maintenant
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
