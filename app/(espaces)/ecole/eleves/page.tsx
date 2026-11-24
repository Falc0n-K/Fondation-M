import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "École : mes élèves" };

// Maquette de référence : design/screens/ecole__EcoleEleves.jpg
export default async function EcoleEleves() {
  const d = await getEcran("EcoleEleves");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos élèves</p>
          <h1 className="m-h1">Chaque élève a un fil à tirer</h1>
          <p className="m-sous">
            212 élèves enregistrés, chacun avec l'autorisation de ses parents. Leurs noms restent visibles
            par votre école seulement.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/ecole/eleves/import" className="m-btn">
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
              <path d="M12 21V9M7 14l5-5 5 5M4 3h16" />
            </svg>
            Importer un fichier CSV
          </Link>
          <Link href="/ecole/eleves" className="m-btn m-btn--accent m-btn--petit">
            Ajouter un élève
          </Link>
        </div>
      </header>
      <div className="el-wrap">
        <div className="m-card">
          <div className="m-toolbar" style={{ marginBottom: "12px" }}>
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
              <input placeholder="Nom, classe, filière visée" />
            </label>
            <div className="m-pills">
              {d.boutons.map((x, i) => (
                <button key={i} aria-pressed={x.presse}>
                  {x.bouton}
                </button>
              ))}
            </div>
          </div>
          <div className="m-table-wrap">
            <table className="m-table">
              <thead>
                <tr>
                  <th>Élève</th>
                  <th>Classe</th>
                  <th>Filière visée</th>
                  <th>Autorisation parentale</th>
                  <th>Sessions</th>
                  <th>Présence</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {d.lignes.map((x, i) => (
                  <tr key={i}>
                    <td>
                      <span className="m-who">
                        <span className="el-ini">{x.eleve}</span>
                        <span>{x.eleve2}</span>
                      </span>
                    </td>
                    <td>{x.classe}</td>
                    <td>{x.filiereVisee}</td>
                    <td>
                      <span className="x-chip x-chip--ok">{x.contact}</span>
                    </td>
                    <td>{x.rendezVous}</td>
                    <td>{x.presence}</td>
                    <td>
                      <Link href="/ecole/suivi" className="m-btn m-btn--petit">
                        Suivi
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="m-pag">
            <span>7 sur 212</span>
            <div>
              <button className="m-btn m-btn--petit">Précédent</button>
              <button className="m-btn m-btn--petit">Suivant</button>
            </div>
          </div>
        </div>
        <aside className="el-dr">
          <p className="m-lab">Ajouter un élève</p>
          <div className="x-r2">
            <div className="m-champ">
              <label>Prénom</label>
              <input className="m-in" type="text" defaultValue="Mariama" />
            </div>
            <div className="m-champ">
              <label>Nom</label>
              <input className="m-in" type="text" defaultValue="Sall" />
            </div>
          </div>
          <div className="x-r2">
            <div className="m-champ">
              <label>Classe</label>
              <select className="m-in">
                <option>Terminale L</option>
                <option>1re S2</option>
                <option>2nde C</option>
              </select>
            </div>
            <div className="m-champ">
              <label>Filière visée</label>
              <input className="m-in" type="text" defaultValue="Architecture" />
            </div>
          </div>
          <label className="m-check" style={{ border: "0", minHeight: "0" }}>
            <input type="checkbox" defaultChecked required />
            <span style={{ fontWeight: "500", fontSize: "13px" }}>
              J'ai reçu l'autorisation écrite de ses parents (obligatoire pour un élève mineur).
            </span>
          </label>
          <p className="m-aide">
            Aucun numéro de téléphone n'est demandé : les convocations passent par l'école. Sans autorisation,
            l'élève participe aux sessions mais n'est compté que dans l'effectif, sans son nom.
          </p>
          <Link href="/ecole/eleves" className="m-btn m-btn--plein" style={{ justifyContent: "center" }}>
            Ajouter l'élève
          </Link>
        </aside>
      </div>
    </>
  );
}
