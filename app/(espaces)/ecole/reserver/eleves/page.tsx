import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "École : choisir les élèves et confirmer" };

// Maquette de référence : design/screens/ecole__EcoleReserver2.jpg
export default async function EcoleReserver2() {
  const d = await getEcran("EcoleReserver2");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Ouvrir une porte</p>
          <h1 className="m-h1">Confirmer le rendez-vous avec Baïla Diallo</h1>
          <p className="m-sous">
            Jeudi 3 décembre, 10 h à 11 h 30, au lycée. Choisissez les élèves ou un groupe.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/ecole/reserver" className="m-btn">
            Changer de créneau
          </Link>
          <Link href="/ecole/rendez-vous" className="m-btn m-btn--accent m-btn--petit">
            Confirmer la réservation
          </Link>
        </div>
      </header>
      <div className="x-2">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="x-sec">
            <h2>Qui participe&nbsp;?</h2>
            <div className="m-pills">
              {d.boutons.map((x, i) => (
                <button key={i} aria-pressed={x.presse}>
                  {x.bouton}
                </button>
              ))}
            </div>
            <div className="x-r2">
              <div className="m-champ">
                <label>Groupe</label>
                <select className="m-in">
                  <option>1re S2 · 32 élèves</option>
                  <option>Terminale L · 28 élèves</option>
                  <option>Groupe droit et sciences po · 14 élèves</option>
                </select>
              </div>
              <div className="m-champ">
                <label>Places</label>
                <input className="m-in" type="number" defaultValue="32" />
                <p className="m-aide">Baïla Diallo accepte jusqu'à 40 élèves.</p>
              </div>
            </div>
            <div className="m-tags">
              {d.tags.map((x, i) => (
                <span key={i} className="m-tag">
                  {x.tag}
                </span>
              ))}
            </div>
          </section>
          <section className="x-sec">
            <h2>Le rendez-vous</h2>
            <div className="x-r3">
              <div className="m-champ">
                <label>Format</label>
                <select className="m-in">
                  <option>Présentiel, au lycée</option>
                  <option>Visio</option>
                </select>
              </div>
              <div className="m-champ">
                <label>Salle</label>
                <input className="m-in" type="text" defaultValue="Salle polyvalente" />
              </div>
              <div className="m-champ">
                <label>Thème</label>
                <input className="m-in" type="text" defaultValue="Le droit, un métier pour qui ?" />
              </div>
            </div>
            <div className="m-champ">
              <label>Un mot pour l'intervenant</label>
              <textarea
                className="m-in"
                defaultValue="Nos élèves hésitent entre droit et sciences politiques. Ils aimeraient savoir à quoi ressemble une journée de juriste."
              />
            </div>
          </section>
        </div>
        <aside className="x-aside">
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="x-who">
              <img
                src="/images/intervenants/baila.jpg"
                alt="Baïla Diallo"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "center 20%",
                  flex: "none",
                }}
              />
              <span>
                <b>Baïla Diallo</b>
                <small>Juriste en droit social · 4,8 sur 5</small>
              </span>
            </div>
            <hr className="m-sep" />
            <p className="m-lab">Après confirmation</p>
            <ol className="x-tl">
              {d.elements.map((x, i) => (
                <li key={i} data-e={x.dE}>
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </>
  );
}
