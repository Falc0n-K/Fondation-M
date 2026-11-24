import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Demande étape 3" };

// Maquette de référence : design/screens/universite__UnivDemande3.jpg
export default async function UnivDemande3() {
  const d = await getEcran("UnivDemande3");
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
          Étape 3 sur 4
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
          <fieldset className="m-fs">
            <legend>Qui choisit l'intervenant&nbsp;?</legend>{" "}
            <label className="m-choice">
              <input type="radio" name="qui" />
              <span>
                <b>La Fondation</b>
                <p>Elle choisit le profil le plus adapté parmi ses intervenants validés.</p>
              </span>
            </label>{" "}
            <label className="m-choice">
              <input type="radio" name="qui" defaultChecked />
              <span>
                <b>Je choisis dans le catalogue</b>
                <p>La Fondation vérifie sa disponibilité et vous propose une autre personne si besoin.</p>
              </span>
            </label>
          </fieldset>
          <div className="m-champ">
            <span className="m-l2">Votre choix</span>{" "}
            <label className="m-search" style={{ minWidth: "0" }}>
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
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input type="search" aria-label="Rechercher un intervenant" placeholder="Métier, thème" />
            </label>
          </div>
          <div className="m-cards" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))" }}>
            <label className="m-choice" style={{ flexDirection: "column" }}>
              <span style={{ display: "flex", gap: "12px", alignItems: "center", width: "100%" }}>
                <input type="radio" name="int" defaultChecked />
                <span className="m-av  m-av--l">FS</span>
                <span>
                  <b>Fatou Sow</b>
                  <p>Médecin urgentiste</p>
                </span>
              </span>
              <div className="m-tags">
                <span className="m-tag">Santé</span>
                <span className="m-tag">Orientation</span>
              </div>
            </label>
            <label className="m-choice" style={{ flexDirection: "column" }}>
              <span style={{ display: "flex", gap: "12px", alignItems: "center", width: "100%" }}>
                <input type="radio" name="int" />
                <img className="m-av m-av--t m-av--l" src="/images/intervenants/khady.jpg" alt="Khady Ba" />
                <span>
                  <b>Khady Ba</b>
                  <p>Pharmacienne</p>
                </span>
              </span>
              <div className="m-tags">
                <span className="m-tag">Pharmacie</span>
                <span className="m-tag">Entrepreneuriat</span>
              </div>
            </label>
          </div>
          <p className="m-aide">Aucune coordonnée n'est affichée : la Fondation organise tout.</p>
          <hr className="m-sep" />
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/universite/demandes/nouvelle/besoin" className="m-btn">
              Retour
            </Link>
            <Link href="/universite/demandes/nouvelle/envoi" className="m-btn m-btn--accent">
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
