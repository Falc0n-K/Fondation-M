import type { Metadata } from "next";
import { EtapeCandidature } from "@/components/inscription/candidature";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Intervenant 2/5 : parcours" };

// Maquette de référence : design/screens/onboarding__InscInt2.jpg
export default async function InscInt2() {
  const d = await getEcran("InscInt2");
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
          <small>Devenir tisseur de destin</small>
          <h2>Votre parcours, avec ses détours, est précieux.</h2>
          <p>
            Les étudiants ne cherchent pas un parcours parfait. Ils cherchent quelqu'un qui leur ressemble.
          </p>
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
          <p>Étape 2 sur 5 · environ 6 minutes en tout</p>
        </div>
        <div className="a-head">
          <h1>Votre parcours</h1>
          <EtapeCandidature requis={["metier-actuel"]} libelles={{ "metier-actuel": "votre métier actuel" }} />
          <p>Ce que vous faites, et ce que vous aimeriez transmettre.</p>
        </div>
        <div className="a-form">
          <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
            <label className="a-av">Ajouter une photo</label>
            <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="a-row">
                <div className="a-f">
                  <label htmlFor="metier-actuel">Métier actuel</label>
                  <input id="metier-actuel" className="a-in" type="text" defaultValue="" placeholder="" />
                </div>
                <div className="a-f">
                  <label htmlFor="annees-d-experience">Années d'expérience</label>
                  <select id="annees-d-experience" className="a-in">
                    <option>10 à 15 ans</option>
                    <option>Moins de 5 ans</option>
                    <option>5 à 10 ans</option>
                    <option>Plus de 15 ans</option>
                  </select>
                </div>
              </div>
              <div className="a-row">
                <div className="a-f">
                  <label htmlFor="entreprise">Entreprise</label>
                  <input id="entreprise" className="a-in" type="text" defaultValue="" placeholder="" />
                </div>
                <div className="a-f">
                  <label htmlFor="secteur-d-activite">Secteur d'activité</label>
                  <select id="secteur-d-activite" className="a-in">
                    <option>Juridique et conseil</option>
                    <option>Santé</option>
                    <option>Numérique</option>
                    <option>Industrie</option>
                    <option>Commerce</option>
                    <option>Administration</option>
                    <option>Arts et culture</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <div className="a-f">
            <span className="l">Thèmes que vous pouvez aborder</span>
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
            <label htmlFor="pourquoi-voulez-vous-interveni">Pourquoi voulez-vous intervenir&nbsp;?</label>
            <textarea id="pourquoi-voulez-vous-interveni"
              className="a-in"
              defaultValue=""
            />
          </div>
          <div className="a-actions">
            <Link href="/inscription/intervenant" className="a-btn a-btn--t">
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
            <Link href="/inscription/intervenant/engagement" className="a-btn a-btn--a">
              Continuer
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
