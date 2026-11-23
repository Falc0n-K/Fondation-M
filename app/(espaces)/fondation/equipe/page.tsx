import type { Metadata } from "next";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Équipe et rôles" };

// Maquette de référence : design/screens/fondation__Equipe.jpg
export default async function Equipe() {
  const d = await getEcran("Equipe");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">L'équipe de la Fondation</p>
          <h1 className="m-h1">Celles et ceux qui tiennent le métier à tisser</h1>
          <p className="m-sous">
            Chaque membre de la Fondation voit ce dont son rôle a besoin. Noms des rôles à confirmer.
          </p>
        </div>
        <div className="m-btns">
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
            Inviter un membre
          </button>
        </div>
      </header>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>4 membres</caption>
          <thead>
            <tr>
              <th scope="col">Membre</th>
              <th scope="col">Rôle</th>
              <th scope="col">Dernière connexion</th>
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
                    <span className={x.classeAv}>{x.membre}</span>
                    {x.membre2}
                  </span>
                </td>
                <td>
                  <span className="m-tag">{x.role}</span>
                </td>
                <td className="m-doux">{x.derniereConnexion}</td>
                <td>
                  <span className="m-st m-ok">Actif</span>
                </td>
                <td>
                  <button className="m-btn m-btn--petit" type="button">
                    Modifier
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="m-card m-table-wrap">
        <table className="m-table m-matrix">
          <caption>Droits par rôle</caption>
          <thead>
            <tr>
              <th scope="col">Droit</th>
              <th scope="col">Administration</th>
              <th scope="col">Coordination</th>
              <th scope="col">Gestion des intervenants</th>
              <th scope="col">Impact et partenaires</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Traiter les demandes</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
            </tr>
            <tr>
              <td>Valider les intervenants</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
            </tr>
            <tr>
              <td>Valider les universités</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
            </tr>
            <tr>
              <td>Voir les coordonnées</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
            </tr>
            <tr>
              <td>Voir les évaluations</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
            </tr>
            <tr>
              <td>Indicateurs et exports</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
            </tr>
            <tr>
              <td>Gérer l'équipe et les rôles</td>
              <td>
                <span className="m-ok-ico" aria-label="oui">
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
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
              <td>
                <span className="m-no-ico" aria-label="non">
                  ·
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
