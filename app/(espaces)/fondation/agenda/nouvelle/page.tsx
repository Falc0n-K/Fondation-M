import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Créer une session" };

// Maquette de référence : design/screens/fondation__SessionNouvelle.jpg
export default async function SessionNouvelle() {
  const d = await getEcran("SessionNouvelle");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Une nouvelle rencontre</p>
          <h1 className="m-h1">Créer une session</h1>
          <p className="m-sous">
            Pour une demande d'université, un événement de la Fondation ou une série de rencontres.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/agenda" className="m-btn">
            Annuler
          </Link>
          <Link href="/fondation/agenda" className="m-btn m-btn--accent">
            Créer et prévenir les participants
          </Link>
        </div>
      </header>
      <div className="f-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="f-sec">
            <h2>L'essentiel</h2>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="titre-de-la-session">Titre de la session</label>
                <input id="titre-de-la-session" className="m-in" type="text" defaultValue="Métiers de la santé : par où commencer ?" />
              </div>
              <div className="m-champ">
                <label htmlFor="rattachee-a">Rattachée à</label>
                <select id="rattachee-a" className="m-in">
                  <option>Demande 0142, UGB</option>
                  <option>Événement de la Fondation</option>
                  <option>Aucune demande</option>
                </select>
              </div>
            </div>
            <div className="f-3">
              <div className="m-champ">
                <label htmlFor="theme">Thème</label>
                <select id="theme" className="m-in">
                  <option>Santé</option>
                  <option>Numérique</option>
                  <option>Droit</option>
                  <option>Entrepreneuriat</option>
                  <option>Insertion</option>
                </select>
              </div>
              <div className="m-champ">
                <label htmlFor="format">Format</label>
                <select id="format" className="m-in">
                  <option>Rencontre en amphi</option>
                  <option>Atelier en petit groupe</option>
                  <option>Panel</option>
                  <option>En ligne</option>
                </select>
              </div>
              <div className="m-champ">
                <label htmlFor="repetition">Répétition</label>
                <select id="repetition" className="m-in">
                  <option>Une seule fois</option>
                  <option>Chaque semaine</option>
                  <option>Chaque mois</option>
                </select>
              </div>
            </div>
          </section>
          <section className="f-sec">
            <h2>Université et public</h2>
            <div className="f-3">
              <div className="m-champ">
                <label htmlFor="universite">Université</label>
                <select id="universite" className="m-in">
                  <option>Université Gaston Berger</option>
                  <option>UCAD</option>
                  <option>UASZ</option>
                  <option>UADB</option>
                </select>
              </div>
              <div className="m-champ">
                <label htmlFor="promotion">Promotion</label>
                <input id="promotion" className="m-in" type="text" defaultValue="Licence 3, sciences de la santé" />
              </div>
              <div className="m-champ">
                <label htmlFor="places">Places</label>
                <input id="places" className="m-in" type="number" defaultValue="150" />
              </div>
            </div>
          </section>
          <section className="f-sec">
            <h2>Le tisseur de destin</h2>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="intervenant">Intervenant</label>
                <select id="intervenant" className="m-in">
                  <option>Mame Diarra Fall, sage-femme (14 km)</option>
                  <option>Baïla Diallo (8 km)</option>
                  <option>Ousmane Sy (19 km)</option>
                </select>
                <p className="m-aide">Triés par distance au campus.</p>
              </div>
              <div className="m-champ">
                <label htmlFor="co-intervenant-facultatif">Co-intervenant (facultatif)</label>
                <select id="co-intervenant-facultatif" className="m-in">
                  <option>Aucun</option>
                  <option>Khady Ba</option>
                  <option>Cheikh Ndao</option>
                </select>
              </div>
            </div>{" "}
            <Link
              href="/fondation/demandes/proposer"
              className="m-btn m-btn--petit"
              style={{ alignSelf: "flex-start" }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z" />
                <path d="M9 4v14M15 6v14" />
              </svg>
              Voir les plus proches sur la carte
            </Link>
          </section>
          <section className="f-sec">
            <h2>Date et lieu</h2>
            <div className="f-3">
              {d.champs.map((x, i) => (
                <div key={i} className="m-champ">
                  <label htmlFor={`creneau-${i}`}>{x.libelle}</label>
                  <input id={`creneau-${i}`} className="m-in" type="text" defaultValue={x.valeur} />
                </div>
              ))}
            </div>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="lieu">Lieu</label>
                <input id="lieu" className="m-in" type="text" defaultValue="Campus de Sanar, Saint-Louis" />
              </div>
              <div className="m-champ">
                <label htmlFor="salle">Salle</label>
                <input id="salle" className="m-in" type="text" defaultValue="Amphi B" />
              </div>
            </div>
          </section>
          <section className="f-sec">
            <h2>Pour les étudiants</h2>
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
        </div>
        <aside className="f-aside">
          <div className="f-prev">
            <small>Aperçu du lien étudiant</small>
            <b>Métiers de la santé : par où commencer&nbsp;?</b>
            <p>Vendredi 4 décembre, 15 h, amphi B, campus de Sanar. Avec Mame Diarra Fall, sage-femme.</p>
            <Link href="/etudiant/session" className="m-btn m-btn--petit" style={{ alignSelf: "flex-start" }}>
              Voir la page étudiant
            </Link>
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {d.labs.map((x, i) => (
              <p key={i} className={x.classe} style={x.style}>
                {x.lab}
              </p>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
