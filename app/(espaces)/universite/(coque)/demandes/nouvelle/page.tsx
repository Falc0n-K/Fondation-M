import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Demande étape 1" };

// Maquette de référence : design/screens/universite__UnivDemande1.jpg
export default async function UnivDemande1() {
  const d = await getEcran("UnivDemande1");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/universite">Mes demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nouvelle demande</span>
      </nav>
      <header>
        <h1 className="m-h1">Demander un intervenant</h1>
        <p className="m-sous">
          Décrivez votre besoin. La Fondation étudie votre demande et vous propose l'intervenant le plus
          adapté.
        </p>
      </header>
      <div>
        <p className="m-lab" style={{ marginBottom: "10px" }}>
          Étape 1 sur 4
        </p>
        <ol className="m-steps" aria-label="Progression">
          {d.elements.map((x, i) => (
            <li key={i} data-e={x.dE} aria-current={x.courant}>
              {x.texte}
            </li>
          ))}
        </ol>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form
          className="m-card m-form"
          style={{ flex: "2 1 560px", minWidth: "0", padding: "28px" }}
          aria-label="Formulaire de demande"
        >
          <div className="m-champ">
            <label htmlFor="etab">Établissement</label>
            <input className="m-in" id="etab" defaultValue="Université Gaston Berger" readOnly />
            <p className="m-aide">Rattaché à votre compte, validé par la Fondation.</p>
          </div>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 240px" }}>
              <label htmlFor="ufr">UFR ou département</label>
              <input className="m-in" id="ufr" defaultValue="UFR Sciences de la santé" />
            </div>
            <div className="m-champ" style={{ flex: "1 1 240px" }}>
              <label htmlFor="camp">Campus</label>
              <select className="m-in" id="camp">
                <option>Saint-Louis, campus principal</option>
              </select>
            </div>
          </div>
          <div className="m-champ">
            <label htmlFor="ref">Personne qui suit la demande</label>
            <input className="m-in" id="ref" defaultValue="Moussa Sarr, chargé de l'orientation" />
            <p className="m-aide">La Fondation vous écrit sur la plateforme et par e-mail.</p>
          </div>
          <hr className="m-sep" />
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/universite" className="m-btn">
              Retour
            </Link>
            <Link href="/universite/demandes/nouvelle/besoin" className="m-btn m-btn--accent">
              Continuer
            </Link>
          </div>
        </form>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p className="m-lab">Ce qui se passe ensuite</p>
            <ol className="m-ol">
              {d.elements2.map((x, i) => (
                <li key={i}>{x.texte}</li>
              ))}
            </ol>
            <div className="m-delai">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c9400c"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Réponse sous 48 à 72 h
            </div>
          </div>
          <div className="m-info" role="note">
            <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
              <g stroke="#c9400c" strokeWidth="2.4" strokeLinecap="round">
                <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
              </g>
            </svg>
            <div>
              <b>Un seul interlocuteur</b>
              <p>
                Vous n'êtes jamais en contact direct avec l'intervenant. La Fondation relaie tous les
                échanges.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
