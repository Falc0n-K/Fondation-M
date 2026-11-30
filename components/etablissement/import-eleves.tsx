"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDecider } from "@/lib/demo/etat";
import { useEtablissement } from "@/lib/demo/etablissement";

const MODELE = "prenom;nom;classe;filiere_visee;autorisation_parentale;accord_photos\nAwa;Ndiaye;Terminale L;Droit;oui;non\nMoussa;Faye;Première S2;Médecine;oui;oui\n";
const INTERDITES = /t[ée]l[ée]phone|portable|mobile|whatsapp|adresse|email|e-mail/i;

type Ligne = { prenom: string; nom: string; classe: string; filiere: string; autorisation: boolean; photos: boolean };

/** Lit un CSV (séparateur ; ou ,) et applique les règles des mineurs : aucune colonne de contact. */
export function lireCsv(texte: string): { lignes: Ligne[]; erreurs: string[] } {
  const brutes = texte.replace(/\r/g, "").split("\n").filter((l) => l.trim());
  if (!brutes.length) return { lignes: [], erreurs: ["Le fichier est vide."] };
  const sep = brutes[0].includes(";") ? ";" : ",";
  const entetes = brutes[0].split(sep).map((h) => h.trim().toLowerCase());
  const erreurs: string[] = [];
  const interdites = entetes.filter((h) => INTERDITES.test(h));
  if (interdites.length)
    erreurs.push(`La colonne « ${interdites.join(", ")} » n'est pas importée : la plateforme ne garde aucun contact d'élève mineur. Les convocations passent par l'école.`);
  const col = (nom: string) => entetes.findIndex((h) => h.startsWith(nom));
  const [ip, iN, ic, iF, iA, iPh] = [col("prenom"), col("nom"), col("classe"), col("filiere"), col("autorisation"), col("accord")];
  if (ip < 0 || iN < 0 || ic < 0) {
    erreurs.push("Il manque une colonne obligatoire : prénom, nom ou classe. Repartez du modèle.");
    return { lignes: [], erreurs };
  }
  const oui = (v?: string) => /^(oui|o|x|1|yes)$/i.test((v ?? "").trim());
  const lignes = brutes.slice(1).map((l, n) => {
    const c = l.split(sep);
    if (!c[ip]?.trim() || !c[iN]?.trim() || !c[ic]?.trim()) erreurs.push(`Ligne ${n + 2} incomplète, elle est ignorée.`);
    return { prenom: c[ip]?.trim() ?? "", nom: c[iN]?.trim() ?? "", classe: c[ic]?.trim() ?? "", filiere: iF >= 0 ? c[iF]?.trim() || "Pas encore décidé" : "Pas encore décidé", autorisation: oui(c[iA]), photos: iPh >= 0 && oui(c[iPh]) };
  }).filter((l) => l.prenom && l.nom && l.classe);
  return { lignes, erreurs };
}

// Maquette de référence : design/screens/ecole__EcoleImport.jpg
export function ImportEleves() {
  const courant = useEtablissement();
  const decider = useDecider();
  const router = useRouter();
  const [res, setRes] = useState<ReturnType<typeof lireCsv> | null>(null);
  const [fichier, setFichier] = useState("");
  return (
    <div className="m-grid" style={{ alignItems: "flex-start" }}>
      <section className="m-card m-form" style={{ flex: "2 1 520px", minWidth: 0 }}>
        <div className="m-champ">
          <label htmlFor="csv">Fichier CSV de vos élèves</label>
          <input
            id="csv"
            className="m-in"
            type="file"
            accept=".csv,text/csv"
            style={{ paddingTop: 10 }}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setFichier(f.name);
              setRes(lireCsv(await f.text()));
            }}
            aria-describedby="csv-aide"
          />
          <p className="m-aide" id="csv-aide">
            Colonnes : prénom, nom, classe, filière visée, autorisation parentale (oui ou non), accord photos. Pas de téléphone ni d&apos;adresse.
          </p>
        </div>
        <a className="m-btn m-btn--petit" style={{ alignSelf: "flex-start" }} href={`data:text/csv;charset=utf-8,${encodeURIComponent(MODELE)}`} download="modele-eleves-fondation-m.csv">
          Télécharger le modèle
        </a>
        {res ? (
          <div role="status" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="m-lab">
              {fichier} : {res.lignes.length} élèves prêts, dont {res.lignes.filter((l) => !l.autorisation).length} sans autorisation parentale
            </p>
            {res.erreurs.map((er) => (
              <p key={er} className="m-erreur">
                {er}
              </p>
            ))}
            {res.lignes.length ? (
              <div className="m-table-wrap">
                <table className="m-table">
                  <caption className="m-vh">Aperçu de l&apos;import</caption>
                  <thead>
                    <tr>
                      <th scope="col">Élève</th>
                      <th scope="col">Classe</th>
                      <th scope="col">Filière</th>
                      <th scope="col">Autorisation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {res.lignes.slice(0, 8).map((l, i) => (
                      <tr key={i}>
                        <td>
                          {l.prenom} {l.nom}
                        </td>
                        <td data-label="Classe">{l.classe}</td>
                        <td data-label="Filière">{l.filiere}</td>
                        <td data-label="Autorisation">{l.autorisation ? "Reçue" : "À recueillir"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        ) : null}
        <div className="m-actions-fixes">
          <Link href="/etablissement/eleves" className="m-btn">
            Revenir à mes élèves
          </Link>
          <button
            type="button"
            className="m-btn m-btn--accent"
            disabled={!res?.lignes.length}
            onClick={() => {
              if (!res) return;
              decider({ type: "ajouterEleves", eleves: res.lignes, acteur: { nom: `${courant.referent.affichage}, ${courant.etab.sigle}`, espace: "etablissement" } }, `${res.lignes.length} élèves enregistrés. Merci de leur ouvrir cette porte.`);
              router.push("/etablissement/eleves");
            }}
          >
            {res?.lignes.length ? `Enregistrer ${res.lignes.length} élèves` : "Enregistrer les élèves"}
          </button>
        </div>
      </section>
      <aside className="m-card" style={{ flex: "1 1 300px" }}>
        <p className="m-lab">Le consentement, simplement</p>
        <p style={{ marginTop: 8 }}>
          Chaque année, vous recueillez l&apos;autorisation écrite des parents avec le modèle de lettre de la Fondation, puis vous la cochez ici. Sans autorisation, l&apos;élève participe et compte dans l&apos;effectif, sans son nom. L&apos;accord photos est séparé et refusé par défaut.
        </p>
        <Link href="/documents/lettre-parents" className="m-btn m-btn--petit" style={{ marginTop: 12, alignSelf: "flex-start" }}>
          Télécharger le modèle de lettre aux parents
        </Link>
      </aside>
    </div>
  );
}
