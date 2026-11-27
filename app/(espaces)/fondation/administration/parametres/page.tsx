import type { Metadata } from "next";
import { Onglets } from "@/components/onglets";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { MENTION_PROJET, documentsConformite } from "@/lib/documents";

export const metadata: Metadata = { title: "Administration, paramètres" };

// Maquette de référence : design/screens/fondation__AdminParametres.jpg
export default async function AdminParametres() {
  const d = await getEcran("AdminParametres");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les coulisses de la plateforme</p>
          <h1 className="m-h1">Administration</h1>
          <p className="m-sous">
            Les règles qui font tourner la plateforme. Chaque modification est tracée dans le journal.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/administration/parametres" className="m-btn m-btn--accent">
            Enregistrer
          </Link>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <div className="ad-2">
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="ad-sec">
            <h2>Règles du programme</h2>
            <div className="m-champ">
              <label htmlFor="delai-de-reponse-aux-demandes">Délai de réponse aux demandes</label>
              <select id="delai-de-reponse-aux-demandes" className="m-in">
                <option>72 heures</option>
                <option>48 heures</option>
                <option>5 jours</option>
              </select>
            </div>
            <div className="m-champ">
              <label htmlFor="seuil-d-anonymat-des-avis">Seuil d'anonymat des avis</label>
              <select id="seuil-d-anonymat-des-avis" className="m-in">
                <option>5 réponses minimum</option>
                <option>3 réponses</option>
                <option>10 réponses</option>
              </select>
              <p className="m-aide">En dessous, la synthèse reste masquée.</p>
            </div>
            <div className="m-champ">
              <label htmlFor="rayon-de-recherche-par-defaut-">Rayon de recherche par défaut sur la carte</label>
              <select id="rayon-de-recherche-par-defaut-" className="m-in">
                <option>25 km</option>
                <option>50 km</option>
                <option>100 km</option>
              </select>
            </div>
            <div className="m-champ">
              <label htmlFor="ouverture-du-support-aux-etudi">Ouverture du support aux étudiants</label>
              <select id="ouverture-du-support-aux-etudi" className="m-in">
                <option>2 jours avant la session</option>
                <option>La veille</option>
                <option>Après la session</option>
              </select>
            </div>
          </section>
          <section className="ad-sec">
            <h2>Référentiels</h2>
            {d.rows.map((x, i) => (
              <div key={i} className="ad-row">
                <span>
                  <b>{x.titre}</b>
                  <br />
                  <small style={{ color: "var(--ink2)" }}>{x.detail}</small>
                </span>
                <Link href="/fondation/administration/parametres" className="m-btn m-btn--petit">
                  Modifier
                </Link>
              </div>
            ))}
          </section>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="ad-sec">
            <h2>Messages automatiques</h2>
            {d.rows2.map((x, i) => (
              <div key={i} className="ad-row">
                <span>{x.texte}</span>
                <Link href="/fondation/administration/parametres" className="m-btn m-btn--petit">
                  Modifier
                </Link>
              </div>
            ))}
          </section>
          <section className="ad-sec">
            <h2>Canaux et intégrations</h2>
            {d.switchs.map((x, i) => (
              <label key={i} className="m-switch">
                <span style={{ fontWeight: "600" }}>
                  {x.texte}
                  <small
                    style={{ display: "block", color: "var(--ink2)", fontSize: "12px", fontWeight: "400" }}
                  >
                    {x.detail}
                  </small>
                </span>
                <input type="checkbox" defaultChecked />
              </label>
            ))}
          </section>
          <section className="ad-sec">
            <h2>Données personnelles</h2>
            <div className="ad-row">
              <span>Exporter les données d'un utilisateur</span>
              <Link href="/fondation/administration/parametres" className="m-btn m-btn--petit">
                Exporter
              </Link>
            </div>
            <div className="ad-row">
              <span>Conservation des émargements, élèves mineurs</span>
              <b>1 an</b>
            </div>
            <div className="ad-row">
              <span>Conservation des émargements, étudiants majeurs</span>
              <b>3 ans</b>
            </div>
            <div className="ad-row">
              <span>Identité des élèves mineurs</span>
              <b>Fin d'année scolaire + 1 an</b>
            </div>
          </section>
          <section className="ad-sec" aria-labelledby="documents-conformite">
            <h2 id="documents-conformite">Documents de conformité</h2>
            <p className="m-aide">{MENTION_PROJET}.</p>
            {documentsConformite.map((d) => (
              <div key={d.fichier} className="ad-row">
                <span>
                  <b>{d.titre}</b>
                  <br />
                  <small style={{ color: "var(--ink2)" }}>{d.lien ? d.pour : `${d.pour}, dans le dépôt : ${d.fichier}`}</small>
                </span>
                {d.lien ? (
                  <Link href={d.lien} className="m-btn m-btn--petit" aria-label={`Ouvrir le document : ${d.titre}`}>
                    Ouvrir le document
                  </Link>
                ) : (
                  <b>Interne</b>
                )}
              </div>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}
