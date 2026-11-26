import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Activer son compte 2/3, profil de l'école" };

// Maquette de référence : design/screens/onboarding__EcoleActiv2.jpg
export default async function EcoleActiv2() {
  const d = await getEcran("EcoleActiv2");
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
          <small>Invitation de la Fondation M</small>
          <h2>Parlez-nous de votre établissement.</h2>
          <p>Le niveau et les filières nous aident à proposer les bons tisseurs de destin à vos élèves.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Activation du compte</span>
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
          <p>Étape 2 sur 3</p>
        </div>
        <div className="a-head">
          <h1>Le profil de votre école</h1>
          <p>Vous pourrez le modifier à tout moment.</p>
        </div>
        <div className="a-form">
          <div className="a-row">
            <div className="a-f">
              <label htmlFor="etablissement">Établissement</label>
              <input id="etablissement" className="a-in" type="text" defaultValue="Lycée Les Manguiers" placeholder="" />
            </div>
            <div className="a-f">
              <label htmlFor="ville">Ville</label>
              <input id="ville" className="a-in" type="text" defaultValue="Dakar" placeholder="" />
            </div>
          </div>
          <div className="a-f">
            <span className="l">Niveaux accueillis</span>
            <div className="a-chips">
              {d.choix.map((x, i) => (
                <label key={i}>
                  <input type="checkbox" defaultChecked={x.checked} />
                  {x.libelle}
                </label>
              ))}
            </div>
          </div>
          <div className="a-f">
            <span className="l">Filières</span>
            <div className="a-chips">
              {d.choix2.map((x, i) => (
                <label key={i}>
                  <input type="checkbox" defaultChecked={x.checked} />
                  {x.libelle}
                </label>
              ))}
            </div>
          </div>
          <div className="a-row">
            <div className="a-f">
              <label htmlFor="contact-de-l-ecole">Contact de l'école</label>
              <input id="contact-de-l-ecole" className="a-in" type="tel" defaultValue="+221 33 000 00 00" placeholder="" />
            </div>
            <div className="a-f">
              <label htmlFor="effectif-concerne">Effectif concerné</label>
              <select id="effectif-concerne" className="a-in">
                <option>200 à 500 élèves</option>
                <option>Moins de 200</option>
                <option>Plus de 500</option>
              </select>
            </div>
          </div>
          <div className="a-actions">
            <Link href="/activer/ecole" className="a-btn a-btn--t">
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
            <Link href="/activer/ecole/validation" className="a-btn a-btn--a">
              Envoyer à la Fondation
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
