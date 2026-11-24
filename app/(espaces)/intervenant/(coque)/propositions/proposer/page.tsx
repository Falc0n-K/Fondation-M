import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Proposer" };

// Maquette de référence : design/screens/intervenant__IntProposer.jpg
export default async function IntProposer() {
  const d = await getEcran("IntProposer");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/intervenant/propositions">Propositions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Proposer une intervention</span>
      </nav>
      <header>
        <h1 className="m-h1">Proposer une intervention</h1>
        <p className="m-sous">
          Vous souhaitez intervenir dans une université ? La Fondation étudie votre idée et vous répond sous
          48 à 72 h.
        </p>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form
          className="m-card m-form"
          style={{ flex: "2 1 560px", padding: "28px" }}
          aria-label="Proposition d'intervention"
        >
          <div className="m-champ">
            <label htmlFor="ut">Université souhaitée</label>
            <select className="m-in" id="ut">
              <option>Université Cheikh Anta Diop</option>
              <option>Peu importe, la Fondation choisit</option>
            </select>
          </div>
          <div className="m-champ">
            <label htmlFor="ti">Sujet</label>
            <input className="m-in" id="ti" defaultValue="Atelier : lire et négocier son premier contrat" />
          </div>
          <fieldset className="m-fs">
            <legend>Format</legend>
            <div className="m-row">
              {d.radios.map((x, i) => (
                <label key={i} className="m-radio" style={{ flex: "1 1 160px" }}>
                  <input type="radio" name="f" defaultChecked={x.checked} />
                  {x.radio}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor="p">Période</label>
              <select className="m-in" id="p">
                <option>Janvier 2027</option>
              </select>
            </div>
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor="n">Nombre d'étudiants idéal</label>
              <input className="m-in" id="n" defaultValue="25" />
            </div>
          </div>
          <div className="m-champ">
            <label htmlFor="d">Ce que les étudiants vont en retirer</label>
            <textarea
              className="m-in"
              id="d"
              defaultValue="Savoir repérer les clauses clés d'un contrat de stage ou de CDD et poser les bonnes questions."
            />
          </div>
          <hr className="m-sep" />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
            <Link href="/intervenant" className="m-btn">
              Enregistrer le brouillon
            </Link>
            <Link href="/intervenant" className="m-btn m-btn--accent">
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
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
              Envoyer à la Fondation
            </Link>
          </div>
        </form>
        <aside style={{ flex: "1 1 300px" }}>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p className="m-lab">Ce qui se passe ensuite</p>
            <ol className="m-ol">
              {d.elements.map((x, i) => (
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
        </aside>
      </div>
    </>
  );
}
