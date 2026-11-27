import type { Metadata } from "next";
import { EtapeCandidature } from "@/components/inscription/candidature";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Intervenant 3/5 : engagement" };

// Maquette de référence : design/screens/onboarding__InscInt3.jpg
export default async function InscInt3() {
  const d = await getEcran("InscInt3");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/etu_coach.jpg)", backgroundPosition: "center 30%" }}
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
          <small>Devenir tisseur de destin</small>
          <h2>Un engagement simple, un cadre sûr.</h2>
          <p>La charte protège les étudiants et vous. La Fondation reste l'intermédiaire, toujours.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Candidature tisseur de destin</span>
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
          <p>Étape 3 sur 5 · environ 6 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Votre engagement</h1>
          <EtapeCandidature requis={["charte"]} libelles={{ charte: "votre accord avec la charte" }} />
          <p>Vous choisissez votre rythme. La Fondation s'adapte.</p>
        </div>
        <div className="a-form">
          <div className="a-f">
            <span className="l">Disponibilités habituelles</span>
            <div className="a-chips">
              {d.choix.map((x, i) => (
                <label key={i}>
                  <input type="checkbox" defaultChecked={x.checked} />
                  {x.libelle}
                </label>
              ))}
            </div>
          </div>
          <div className="a-row">
            <div className="a-f">
              <label htmlFor="sessions-par-trimestre">Sessions par trimestre</label>
              <select id="sessions-par-trimestre" className="a-in">
                <option>1 à 2</option>
                <option>3 à 4</option>
                <option>Plus de 4</option>
              </select>
            </div>
            <div className="a-f">
              <label htmlFor="distance-maximale">Distance maximale</label>
              <select id="distance-maximale" className="a-in">
                <option>Dans ma ville</option>
                <option>Jusqu'à 50 km</option>
                <option>Partout au Sénégal</option>
                <option>En ligne seulement</option>
              </select>
            </div>
          </div>
          <div className="a-box">
            <b>La charte du tisseur en bref</b>
            <ul>
              {d.elements2.map((x, i) => (
                <li key={i}>{x.texte}</li>
              ))}
            </ul>
            <Link href="/documents/charte" target="_blank" rel="noopener" style={{ fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}>
              Lire la charte complète
            </Link>
          </div>
          <label className="a-check" htmlFor="charte">
            <input id="charte" type="checkbox" />
            <span>J'accepte la charte du tisseur de destin.</span>
          </label>
          <div className="a-actions">
            <Link href="/inscription/intervenant/parcours" className="a-btn a-btn--t">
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
            <Link href="/inscription/intervenant/validation" className="a-btn a-btn--a">
              Envoyer ma candidature
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
