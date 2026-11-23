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
            212 élèves enregistrés. Les coordonnées restent visibles par votre école et la Fondation
            seulement.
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
                  <th>Contact</th>
                  <th>Rendez-vous</th>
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
                    <td>{x.contact}</td>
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
          <div className="m-champ">
            <label>Téléphone</label>
            <input className="m-in" type="tel" defaultValue="+221 77 000 00 00" />
          </div>
          <div className="m-pills">
            <button aria-pressed="true">Parent</button>
            <button>Élève</button>
          </div>{" "}
          <label className="m-check" style={{ border: "0", minHeight: "0" }}>
            <input type="checkbox" defaultChecked />
            <span style={{ fontWeight: "500", fontSize: "13px" }}>
              Les parents ont donné leur accord (élève mineur).
            </span>
          </label>{" "}
          <Link href="/ecole/eleves" className="m-btn m-btn--plein" style={{ justifyContent: "center" }}>
            Ajouter l'élève
          </Link>
        </aside>
      </div>
    </>
  );
}
