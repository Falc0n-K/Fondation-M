import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université 2/5 : référent" };

// Maquette de référence : design/screens/onboarding__InscUniv2.jpg
export default async function InscUniv2() {
  const d = await getEcran("InscUniv2");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/mer1.jpg)", backgroundPosition: "center 55%" }}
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
          <h2>Une personne, et tout devient simple.</h2>
          <p>
            Le référent reçoit les propositions de la Fondation, confirme les sessions et partage le lien avec
            les étudiants.
          </p>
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
          <p>Étape 2 sur 5 · environ 4 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Le référent de l'université</h1>
          <p>C'est avec cette personne que la Fondation échangera.</p>
        </div>
        <div className="a-form">
          <div className="a-row">
            <div className="a-f">
              <label htmlFor="prenom-et-nom">Prénom et nom</label>
              <input id="prenom-et-nom" className="a-in" type="text" defaultValue="Moussa Sarr" placeholder="" />
            </div>
            <div className="a-f">
              <label htmlFor="fonction">Fonction</label>
              <input id="fonction"
                className="a-in"
                type="text"
                defaultValue="Responsable insertion professionnelle"
                placeholder=""
              />
            </div>
          </div>
          <div className="a-row">
            <div className="a-f">
              <label htmlFor="e-mail-professionnel">E-mail professionnel</label>
              <input id="e-mail-professionnel" className="a-in" type="email" defaultValue="moussa.sarr@ugb.edu.sn" placeholder="" />
              <small>Une adresse de l'université accélère la validation.</small>
            </div>
            <div className="a-f">
              <label htmlFor="telephone">Téléphone</label>
              <input id="telephone" className="a-in" type="tel" defaultValue="+221 77 000 00 00" placeholder="" />
              <small>Visible par la Fondation seulement.</small>
            </div>
          </div>
          <div className="a-f">
            <label htmlFor="mot-de-passe">Mot de passe</label>
            <input id="mot-de-passe" className="a-in" type="password" defaultValue="motdepasse" placeholder="" />
            <small>10 caractères au moins.</small>
          </div>
          <div className="a-actions">
            <Link href="/inscription/universite" className="a-btn a-btn--t">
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
            <Link href="/inscription/universite/justificatif" className="a-btn a-btn--a">
              Continuer
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
