import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Mon profil" };

// Maquette de référence : design/screens/intervenant__IntProfil.jpg
export default async function IntProfil() {
  const d = await getEcran("IntProfil");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Votre fil</p>
          <h1 className="m-h1">Votre profil de tisseur de destin</h1>
          <p className="m-sous">
            Ce que voient les universités dans le catalogue. Vos coordonnées restent connues de la Fondation
            seule.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/universite/intervenants" className="m-btn">
            Voir comme une université
          </Link>
          <Link href="/intervenant" className="m-btn m-btn--accent">
            Enregistrer
          </Link>
        </div>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form className="m-card m-form" style={{ flex: "2 1 560px", padding: "28px" }} aria-label="Profil">
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <img className="m-av m-av--xl" src="/images/intervenants/baila.jpg" alt="Baïla Diallo" />
            <div className="m-btns">
              <button className="m-btn m-btn--petit" type="button">
                Changer la photo
              </button>
              <p className="m-aide" style={{ alignSelf: "center" }}>
                Photo affichée selon la règle de la Fondation, à définir.
              </p>
            </div>
          </div>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 240px" }}>
              <label htmlFor="pn">Prénom et nom</label>
              <input className="m-in" id="pn" defaultValue="Baïla Diallo" />
            </div>
            <div className="m-champ" style={{ flex: "1 1 240px" }}>
              <label htmlFor="me">Métier</label>
              <input className="m-in" id="me" defaultValue="Juriste en droit social" />
            </div>
          </div>
          <div className="m-champ">
            <label htmlFor="bio">Présentation</label>
            <textarea
              className="m-in"
              id="bio"
              defaultValue="Juriste dans une entreprise de télécoms depuis 10 ans. J'aide les étudiants à comprendre le droit au travail, loin des amphis."
            />
            <p className="m-aide">300 caractères au plus.</p>
          </div>
          <div className="m-champ">
            <span className="m-l2">Thèmes</span>
            <div className="m-tags">
              {d.tags.map((x, i) => (
                <span key={i} className="m-tag">
                  {x.tag}
                </span>
              ))}
            </div>
            <button className="m-btn m-btn--petit" type="button">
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
              Ajouter un thème
            </button>
          </div>
          <div className="m-champ">
            <span className="m-l2">Disponibilités</span>
            <div className="m-pills" role="group" aria-label="Jours">
              {d.boutons.map((x, i) => (
                <button key={i} aria-pressed={x.presse}>
                  {x.bouton}
                </button>
              ))}
            </div>
          </div>
        </form>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <p className="m-lab" style={{ marginBottom: "8px" }}>
              Préférences
            </p>{" "}
            {d.switchs.map((x, i) => (
              <label key={i} className="m-switch">
                <span>{x.texte}</span>
                <input type="checkbox" defaultChecked={x.checked} />
              </label>
            ))}
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {d.labs.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.lab}
              </p>
            ))}
            <button className="m-btn m-btn--petit" type="button">
              Modifier
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}
