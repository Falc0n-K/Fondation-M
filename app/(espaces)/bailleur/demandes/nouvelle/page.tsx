import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Nouvelle demande bailleur" };

// Maquette de référence : design/screens/beta__BailleurNouvelle.jpg
export default async function BailleurNouvelle() {
  const d = await getEcran("BailleurNouvelle");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/bailleur/demandes">Mes demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nouvelle demande</span>
      </nav>
      <header>
        <h1 className="m-h1">Nouvelle demande</h1>
        <p className="m-sous">Écrivez à la Fondation. Elle vous répond sous 48 à 72 h.</p>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form
          className="m-card m-form"
          style={{ flex: "2 1 560px", padding: "28px" }}
          aria-label="Demande bailleur"
        >
          <fieldset className="m-fs">
            <legend>Votre demande porte sur</legend>{" "}
            {d.choices.map((x, i) => (
              <label key={i} className="m-choice">
                <input type="radio" name="t" defaultChecked={x.checked} />
                <span>
                  <b>{x.titre}</b>
                  <p>{x.texte}</p>
                </span>
              </label>
            ))}
          </fieldset>
          <div className="m-champ">
            <label htmlFor="pg">Programme concerné</label>
            <select className="m-in" id="pg">
              <option>Santé et orientation</option>
            </select>
          </div>
          <div className="m-champ">
            <label htmlFor="ms">Votre message</label>
            <textarea className="m-in" id="ms" />
          </div>
          <hr className="m-sep" />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
            <Link href="/bailleur/demandes" className="m-btn">
              Annuler
            </Link>
            <Link href="/bailleur/demandes" className="m-btn m-btn--accent">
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
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">Délai</p>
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
            <p className="m-aide">Une visite se cale au moins deux semaines à l'avance avec l'université.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
