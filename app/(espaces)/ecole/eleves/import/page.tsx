import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "École : importer des élèves (CSV)" };

// Maquette de référence : design/screens/ecole__EcoleImport.jpg
export default async function EcoleImport() {
  const d = await getEcran("EcoleImport");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos élèves</p>
          <h1 className="m-h1">Importer une liste d'élèves</h1>
          <p className="m-sous">
            Un fichier CSV ou Excel exporté de votre logiciel de vie scolaire. Vous vérifiez avant d'importer.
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
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
            Télécharger le modèle CSV
          </Link>
          <Link href="/ecole/eleves" className="m-btn m-btn--accent">
            Importer 211 élèves
          </Link>
        </div>
      </header>
      <div className="im-drop">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 3H6v18h12V7zM14 3v4h4" />
        </svg>
        <div style={{ flex: "1" }}>
          <b>eleves-terminale-2026.csv</b>
          <p className="m-note">212 lignes · 6 colonnes détectées</p>
        </div>
        <Link href="/ecole/eleves/import" className="m-btn">
          Changer de fichier
        </Link>
      </div>
      <div className="x-2" style={{ gridTemplateColumns: "1fr 340px" }}>
        <div className="m-card">
          <p className="m-lab" style={{ marginBottom: "10px" }}>
            Aperçu des 5 premières lignes
          </p>
          <div className="m-table-wrap">
            <table className="m-table im-map">
              <thead>
                <tr>
                  <th>Prénom</th>
                  <th>Nom</th>
                  <th>Classe</th>
                  <th>Filière visée</th>
                  <th>Autorisation parentale</th>
                  <th>État</th>
                </tr>
              </thead>
              <tbody>
                {d.lignes.map((x, i) => (
                  <tr key={i}>
                    <td>{x.prenom}</td>
                    <td>{x.nom}</td>
                    <td>{x.classe}</td>
                    <td>{x.filiereVisee}</td>
                    <td>{x.telParentOu}</td>
                    <td>
                      <span className="im-ok">Prêt</span>
                    </td>
                  </tr>
                ))}
                <tr>
                  {d.tds.map((x, i) => (
                    <td key={i}>{x.col}</td>
                  ))}
                  {d.tds2.map((x, i) => (
                    <td key={i}>
                      <span className="im-err">{x.err}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  {d.tds3.map((x, i) => (
                    <td key={i}>{x.col}</td>
                  ))}
                  <td>
                    <span className="im-ok">Prêt</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <aside className="m-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <p className="m-lab">Résultat</p>
          {d.lignes2.map((x, i) => (
            <div key={i} className="m-ligne">
              <p className="m-n">{x.n}</p>
              <p className={x.classeP}>{x.s}</p>
            </div>
          ))}{" "}
          <label className="m-check" style={{ border: "0" }}>
            <input type="checkbox" defaultChecked />
            <span style={{ fontWeight: "500", fontSize: "13px" }}>
              J'atteste que l'école a reçu l'autorisation écrite des parents de chaque élève mineur importé. Les élèves sans autorisation sont comptés dans les effectifs, sans leur nom.
            </span>
          </label>
        </aside>
      </div>
    </>
  );
}
