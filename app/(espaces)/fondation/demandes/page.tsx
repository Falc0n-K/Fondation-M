import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "File des demandes" };

// Maquette de référence : design/screens/fondation__Demandes.jpg
export default async function Demandes() {
  const d = await getEcran("Demandes");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les besoins des universités</p>
          <h1 className="m-h1">Chaque demande est une promesse faite à des étudiants</h1>
          <p className="m-sous">
            Toutes les demandes qui passent par la Fondation. Réponse attendue sous 48 à 72 h.
          </p>
        </div>
        <div className="m-btns">
          <button className="m-btn" type="button">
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
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
            Exporter
          </button>
          <button className="m-btn m-btn--accent" type="button">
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
              <path d="M12 5v14M5 12h14" />
            </svg>
            Créer un panel
          </button>
        </div>
      </header>
      <div className="m-tabs" role="tablist" aria-label="Statut">
        {d.boutons.map((x, i) => (
          <button key={i} role="tab" aria-selected={x.selected}>
            {x.bouton}
            <i>{x.pastille}</i>
          </button>
        ))}
      </div>
      <div className="m-toolbar">
        <label className="m-search">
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
          <input
            type="search"
            aria-label="Rechercher une demande"
            placeholder="Université, thème, intervenant"
          />
        </label>{" "}
        <div className="m-pills" role="group" aria-label="Type de demande">
          {d.boutons2.map((x, i) => (
            <button key={i} aria-pressed={x.presse}>
              {x.bouton}
            </button>
          ))}
        </div>
      </div>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>42 demandes</caption>
          <thead>
            <tr>
              <th scope="col">Demandeur</th>
              <th scope="col">Thème</th>
              <th scope="col">Type</th>
              <th scope="col">Date souhaitée</th>
              <th scope="col">Statut</th>
              <th scope="col">
                <span className="m-doux">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {d.lignes.map((x, i) => (
              <tr key={i}>
                <td>
                  <span className="m-who">
                    <span className={x.classeAv}>{x.demandeur}</span>
                    <span>
                      {x.demandeur2}
                      <span className="m-sub">{x.demandeur3}</span>
                    </span>
                  </span>
                </td>
                <td>{x.theme}</td>
                <td className="m-doux">{x.type}</td>
                <td>{x.dateSouhaitee}</td>
                <td>
                  <span className={x.classeSt}>{x.statut}</span>
                </td>
                <td>
                  <Link href="/fondation/demandes/detail" className="m-btn m-btn--petit">
                    Ouvrir
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="m-pag">
          <span>1 à 7 sur 42</span>
          <div>
            <button className="m-btn m-btn--petit" type="button">
              Précédente
            </button>
            <button className="m-btn m-btn--petit" type="button">
              Suivante
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
