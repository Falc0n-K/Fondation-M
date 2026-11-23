import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Dépôt de demande d'une université" };

// Maquette de référence : design/screens/universite__Demande.jpg
export default async function Demande() {
  const d = await getEcran("Demande");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/universite">Mes demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nouvelle demande</span>
      </nav>
      <header>
        <h1 style={{ font: "800 30px/36px 'Schibsted Grotesk',sans-serif" }}>Demander un intervenant</h1>
        <p className="m-sous">
          Décrivez votre besoin. La Fondation étudie votre demande et vous propose l'intervenant le plus
          adapté.
        </p>
      </header>
      <div>
        <p className="m-lab" style={{ marginBottom: "10px" }}>
          Étape 2 sur 4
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
            <label htmlFor="theme">Thème de la session</label>{" "}
            <select className="m-in" id="theme">
              <option>Choisissez un thème</option>
              <option>Métiers de la santé</option>
              <option>Entrepreneuriat</option>
              <option>Numérique</option>
            </select>{" "}
            <p className="m-aide">Vous ne trouvez pas votre thème ? Écrivez-le dans les précisions.</p>
          </div>
          <fieldset className="m-fs">
            <legend>Public concerné</legend>
            <div className="m-row">
              <label className="m-radio" style={{ flex: "1 1 220px" }}>
                <input type="radio" name="public" defaultChecked />
                Une promotion entière
              </label>{" "}
              <label className="m-radio" style={{ flex: "1 1 220px" }}>
                <input type="radio" name="public" />
                Un petit groupe d'étudiants
              </label>
            </div>
          </fieldset>
          <div className="m-row">
            {d.champs.map((x, i) => (
              <div key={i} className="m-champ" style={x.style}>
                <label htmlFor={x.for}>{x.libelle}</label>{" "}
                <input
                  className="m-in"
                  id={x.id}
                  inputMode={x.inputmode}
                  defaultValue={x.valeur}
                  type={x.type}
                />
              </div>
            ))}
          </div>
          <p className="m-aide" style={{ marginTop: "-12px" }}>
            Heure de Dakar. Une date proche peut être décalée par la Fondation.
          </p>
          <div className="m-champ">
            <label htmlFor="prec">Précisions</label>{" "}
            <textarea
              className="m-in"
              id="prec"
              placeholder="Objectif de la session, niveau des étudiants, contraintes de salle"
            />
          </div>
          <div className="m-champ">
            <span className="m-l2">Documents de la session</span>{" "}
            <div className="m-depot">
              <p className="m-aide">PDF, Word ou image. 10 Mo maximum par fichier.</p>{" "}
              <button className="m-btn" type="button">
                Choisir un fichier
              </button>
            </div>
            <div className="m-fichier">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5b4a73"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M14 3H6v18h12V7zM14 3v4h4" />
              </svg>
              <b>programme-promotion.pdf</b>
              <span className="m-aide">1,2 Mo</span>
              <button type="button" aria-label="Retirer programme-promotion.pdf">
                Retirer
              </button>
            </div>
          </div>
          <hr className="m-sep" />
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/universite/demandes/nouvelle" className="m-btn">
              Retour
            </Link>{" "}
            <Link href="/universite/demandes/nouvelle/intervenant" className="m-btn m-btn--accent">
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
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Réponse sous 48 à 72 h
            </div>
          </div>
          <div className="m-info" role="note">
            <svg
              width="20"
              height="20"
              viewBox="0 0 22 22"
              aria-hidden="true"
              style={{ flex: "none", marginTop: "2px" }}
            >
              <g stroke="#c9400c" strokeWidth="2.4" strokeLinecap="round">
                <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
              </g>
            </svg>{" "}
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
