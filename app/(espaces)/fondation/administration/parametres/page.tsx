import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : administration, paramètres" };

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
      <div className="m-tabs" role="tablist">
        <Link href="/fondation/administration" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Utilisateurs
          </button>
        </Link>
        <Link href="/fondation/administration/validations" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Validations <i>6</i>
          </button>
        </Link>
        <Link href="/fondation/administration/parametres" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="true">
            Paramètres
          </button>
        </Link>
        <Link href="/fondation/administration/parametres" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Journal d'activité
          </button>
        </Link>
      </div>
      <div className="ad-2">
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="ad-sec">
            <h2>Règles du programme</h2>
            <div className="m-champ">
              <label>Délai de réponse aux demandes</label>
              <select className="m-in">
                <option>72 heures</option>
                <option>48 heures</option>
                <option>5 jours</option>
              </select>
            </div>
            <div className="m-champ">
              <label>Seuil d'anonymat des avis</label>
              <select className="m-in">
                <option>5 réponses minimum</option>
                <option>3 réponses</option>
                <option>10 réponses</option>
              </select>
              <p className="m-aide">En dessous, la synthèse reste masquée.</p>
            </div>
            <div className="m-champ">
              <label>Rayon de recherche par défaut sur la carte</label>
              <select className="m-in">
                <option>25 km</option>
                <option>50 km</option>
                <option>100 km</option>
              </select>
            </div>
            <div className="m-champ">
              <label>Ouverture du support aux étudiants</label>
              <select className="m-in">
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
        </div>
      </div>
    </>
  );
}
