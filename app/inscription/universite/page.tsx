import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université 1/5 : établissement" };

// Maquette de référence : design/screens/onboarding__InscUniv1.jpg
export default async function InscUniv1() {
  const d = await getEcran("InscUniv1");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/foule2.jpg)", backgroundPosition: "center 45%" }}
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
          <h2>Vos étudiants méritent de rencontrer des parcours réels.</h2>
          <p>Inscrivez votre établissement. La Fondation s'occupe de trouver les bons tisseurs de destin.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/inscription">Changer de profil</Link>
        </div>
        <div className="a-prog" aria-label="Progression">
          <ol>
            {d.elements.map((x, i) => (
              <li key={i} data-e={x.dE}>
                {x.texte}
              </li>
            ))}
          </ol>
          <p>Étape 1 sur 5 · environ 4 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Votre établissement</h1>
          <p>Ces informations nous aident à proposer des intervenants proches de vous.</p>
        </div>
        <div className="a-form">
          <div className="a-f">
            <label htmlFor="nom-de-l-universite">Nom de l'université</label>
            <select id="nom-de-l-universite" className="a-in">
              <option>Université Gaston Berger</option>
              <option>Université Cheikh Anta Diop</option>
              <option>Université Assane Seck</option>
              <option>Université Alioune Diop</option>
              <option>Université Iba Der Thiam</option>
            </select>
            <small>Absent de la liste ? Écrivez à la Fondation.</small>
          </div>
          <div className="a-row">
            <div className="a-f">
              <label htmlFor="ufr-ou-service">UFR ou service</label>
              <input id="ufr-ou-service"
                className="a-in"
                type="text"
                defaultValue="UFR Sciences économiques et de gestion"
                placeholder=""
              />
            </div>
            <div className="a-f">
              <label htmlFor="etudiants-concernes">Étudiants concernés</label>
              <select id="etudiants-concernes" className="a-in">
                <option>500 à 2 000</option>
                <option>Moins de 500</option>
                <option>Plus de 2 000</option>
              </select>
            </div>
          </div>
          <div className="a-f">
            <label htmlFor="adresse-du-campus">Adresse du campus</label>
            <input id="adresse-du-campus"
              className="a-in"
              type="text"
              defaultValue="Route de Ngallèle, Saint-Louis"
              placeholder=""
            />
            <small>Utilisée pour trouver les intervenants les plus proches.</small>
          </div>
          <div className="a-map">
            <svg viewBox="0 0 560 150" aria-hidden="true">
              <rect width="560" height="150" fill="#e8e2d6" />
              <path d="M0 110 C120 90 200 130 320 100 S500 60 560 80 L560 150 L0 150Z" fill="#bfd8e6" />
              <path
                d="M40 0 L120 150 M260 0 L220 150 M0 50 L560 40 M380 0 L460 150"
                stroke="#fff"
                strokeWidth="6"
              />
              <path d="M0 50 L560 40" stroke="#f3d9a8" strokeWidth="4" />
              <g transform="translate(300 34)">
                <path d="M0 0c-9 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26C16 7 9 0 0 0z" fill="#c9400c" />
                <circle cy="16" r="6" fill="#fff" />
              </g>
            </svg>
          </div>
          <div className="a-actions">
            <span />
            <Link href="/inscription/universite/referent" className="a-btn a-btn--a">
              Continuer
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
