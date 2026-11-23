import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : agenda des sessions" };

// Maquette de référence : design/screens/fondation__Sessions.jpg
export default async function Sessions() {
  const d = await getEcran("Sessions");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">L'agenda des rencontres</p>
          <h1 className="m-h1">Toutes les rencontres, au même endroit</h1>
          <p className="m-sous">Cliquez sur une session pour l'ouvrir et la modifier.</p>
        </div>
        <div className="m-btns">
          <Link
            href="/fondation/alertes"
            className="m-btn"
            style={{ color: "var(--accent)", borderColor: "#f2c4ae" }}
          >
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
              <path d="M12 3l10 18H2z" />
              <path d="M12 10v5M12 18v.01" />
            </svg>
            3 alertes
          </Link>
          <Link href="/fondation/agenda/nouvelle" className="m-btn m-btn--accent m-btn--petit">
            Créer une session
          </Link>
        </div>
      </header>
      <div className="g-wrap">
        <aside className="g-side">
          <div className="g-mini">
            <p style={{ fontWeight: "700", marginBottom: "8px" }}>Décembre 2026</p>
            <table>
              <tbody>
                <tr>
                  <th>L</th>
                  <th>M</th>
                  <th>M</th>
                  <th>J</th>
                  <th>V</th>
                  <th>S</th>
                  <th>D</th>
                </tr>
                {d.lignes.map((x, i) => (
                  <tr key={i}>
                    <td className={x.classeTd}>{x.l}</td>
                    <td className={x.classeTd2}>{x.m}</td>
                    <td className={x.classeTd3}>{x.m2}</td>
                    <td className={x.classeTd4}>{x.j}</td>
                    <td className={x.classeTd5}>{x.v}</td>
                    <td className={x.classeTd6}>{x.s}</td>
                    <td className={x.classeTd7}>{x.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="g-cals">
            <p className="m-lab">Universités</p>
            {d.choix.map((x, i) => (
              <label key={i}>
                <input type="checkbox" defaultChecked style={x.styleInput} />
                {x.libelle}
              </label>
            ))}
          </div>
          <div className="g-cals">
            <p className="m-lab">Statut</p>
            {d.choix2.map((x, i) => (
              <label key={i}>
                <input type="checkbox" defaultChecked={x.checked} />
                {x.libelle}
              </label>
            ))}
          </div>
        </aside>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: "0" }}>
          <div className="g-bar">
            <button className="m-btn" type="button">
              Aujourd'hui
            </button>
            <span className="g-ico">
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
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </span>
            <span className="g-ico">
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
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            <h2 style={{ whiteSpace: "nowrap" }}>30 nov. au 5 déc. 2026</h2>
            <div className="g-seg">
              {d.boutons.map((x, i) => (
                <button key={i} aria-pressed={x.presse}>
                  {x.bouton}
                </button>
              ))}
            </div>
          </div>
          <div className="g-cal">
            <div className="g-days">
              <div />
              {d.divs.map((x, i) => (
                <div key={i} className={x.classe}>
                  {x.texte}
                  <b>{x.titre}</b>
                </div>
              ))}
            </div>
            <div className="g-grid">
              <div className="g-hours">
                {d.spans.map((x, i) => (
                  <span key={i}>{x.texte}</span>
                ))}
              </div>
              <div className="g-col">
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "106px", height: "74.0px", background: "#fff7c2", borderColor: "#a58a00" }}
                  data-t="Atelier CV et entretien"
                  data-u="UASZ"
                  data-i="Ousmane Sy"
                  data-j="Lun 30 déc."
                  data-h1="10:00"
                  data-h2="11:30"
                  data-l="Amphi 2, Ziguinchor"
                  data-n="60"
                >
                  <b>Atelier CV et entretien</b>10:00 à 11:30 · UASZ
                  <br />
                  Ousmane Sy
                </button>
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "314px", height: "100px", background: "#ece6f3", borderColor: "#23003f" }}
                  data-t="Panel entrepreneuriat"
                  data-u="UCAD"
                  data-i="Mame Diarra Fall"
                  data-j="Lun 30 déc."
                  data-h1="14:00"
                  data-h2="16:00"
                  data-l="Amphi Cheikh A. Diop"
                  data-n="120"
                >
                  <b>Panel entrepreneuriat</b>14:00 à 16:00 · UCAD
                  <br />
                  Mame Diarra Fall
                </button>
              </div>
              <div className="g-col">
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "54px", height: "48px", background: "#e7f1fb", borderColor: "#1f5f99" }}
                  data-t="Point coordination"
                  data-u="Fondation"
                  data-i="Équipe Fondation"
                  data-j="Mar 1 déc."
                  data-h1="09:00"
                  data-h2="10:00"
                  data-l="Visio"
                  data-n="8"
                >
                  <b>Point coordination</b>09:00 à 10:00 · Fondation
                  <br />
                  Équipe Fondation
                </button>
              </div>
              <div className="g-col">
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="true"
                  style={{ top: "366px", height: "100px", background: "#fbe9e1", borderColor: "#c9400c" }}
                  data-t="Droit et insertion"
                  data-u="UGB"
                  data-i="Baïla Diallo"
                  data-j="Mer 2 déc."
                  data-h1="15:00"
                  data-h2="17:00"
                  data-l="Amphi A, Sanar"
                  data-n="45"
                >
                  <b>Droit et insertion</b>15:00 à 17:00 · UGB
                  <br />
                  Baïla Diallo
                </button>
              </div>
              <div className="g-col">
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "106px", height: "100px", background: "#e5f4e4", borderColor: "#2e7d32" }}
                  data-t="Orientation après la licence"
                  data-u="UADB"
                  data-i="Khady Ba"
                  data-j="Jeu 3 déc."
                  data-h1="10:00"
                  data-h2="12:00"
                  data-l="Salle 12, Bambey"
                  data-n="80"
                >
                  <b>Orientation après la licence</b>10:00 à 12:00 · UADB
                  <br />
                  Khady Ba
                </button>
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "366px", height: "74.0px", background: "#fbe9e1", borderColor: "#c9400c" }}
                  data-t="Métiers de la santé"
                  data-u="UGB"
                  data-i="À confirmer"
                  data-j="Jeu 3 déc."
                  data-h1="15:00"
                  data-h2="16:30"
                  data-l="Amphi B, Sanar"
                  data-n="150"
                >
                  <b>Métiers de la santé</b>15:00 à 16:30 · UGB
                  <br />À confirmer
                </button>
              </div>
              <div className="g-col">
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "158px", height: "48px", background: "#ece6f3", borderColor: "#23003f" }}
                  data-t="Conférence numérique"
                  data-u="UCAD"
                  data-i="Cheikh Ndao"
                  data-j="Ven 4 déc."
                  data-h1="11:00"
                  data-h2="12:00"
                  data-l="En ligne"
                  data-n="200"
                >
                  <b>Conférence numérique</b>11:00 à 12:00 · UCAD
                  <br />
                  Cheikh Ndao
                </button>
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "314px", height: "100px", background: "#fbe9e1", borderColor: "#c9400c" }}
                  data-t="Métiers de la santé"
                  data-u="UGB"
                  data-i="Mame Diarra Fall"
                  data-j="Ven 4 déc."
                  data-h1="14:00"
                  data-h2="16:00"
                  data-l="Amphi B, Sanar"
                  data-n="150"
                >
                  <b>Métiers de la santé</b>14:00 à 16:00 · UGB
                  <br />
                  Mame Diarra Fall
                </button>
              </div>
              <div className="g-col">
                <button
                  className="g-ev"
                  type="button"
                  aria-pressed="false"
                  style={{ top: "106px", height: "126.0px", background: "#e7f1fb", borderColor: "#1f5f99" }}
                  data-t="Journée des tisseurs"
                  data-u="Fondation"
                  data-i="12 intervenants"
                  data-j="Sam 5 déc."
                  data-h1="10:00"
                  data-h2="12:30"
                  data-l="Dakar, siège"
                  data-n="60"
                >
                  <b>Journée des tisseurs</b>10:00 à 12:30 · Fondation
                  <br />
                  12 intervenants
                </button>
              </div>
              <div className="g-now" aria-hidden="true" />
            </div>
          </div>
        </div>
        <aside className="g-dr" id="dr" aria-label="Détail de la session">
          <div className="g-dr-h">
            <span className="m-st m-ok">Confirmée</span>
            <span style={{ display: "flex", gap: "6px" }}>
              <span className="g-ico">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="8" y="8" width="13" height="13" rx="2" />
                  <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                </svg>
              </span>
              <span className="g-ico">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
            </span>
          </div>
          <div className="m-champ">
            <label>Titre</label>
            <input className="m-in" type="text" defaultValue="Droit et insertion" name="t" />
          </div>
          <div className="g-2">
            <div className="m-champ">
              <label>Université</label>
              <select className="m-in" name="u">
                <option>UGB</option>
                <option>UCAD</option>
                <option>UASZ</option>
                <option>UADB</option>
                <option>Fondation</option>
              </select>
            </div>
            <div className="m-champ">
              <label>Inscrits</label>
              <input className="m-in" type="number" defaultValue="45" name="n" />
            </div>
          </div>
          <div className="m-champ">
            <label>Intervenant</label>
            <input className="m-in" type="text" defaultValue="Baïla Diallo" name="i" />
          </div>
          <div className="g-2">
            <div className="m-champ">
              <label>Date</label>
              <input className="m-in" type="text" defaultValue="Mer 2 déc." name="j" />
            </div>
            <div className="m-champ">
              <label>Lieu</label>
              <input className="m-in" type="text" defaultValue="Amphi A, Sanar" name="l" />
            </div>
          </div>
          <div className="g-2">
            <div className="m-champ">
              <label>Début</label>
              <input className="m-in" type="text" defaultValue="15:00" name="h1" />
            </div>
            <div className="m-champ">
              <label>Fin</label>
              <input className="m-in" type="text" defaultValue="17:00" name="h2" />
            </div>
          </div>
          <div className="m-fichier">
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
              <path d="M14 3H6v18h12V7zM14 3v4h4" />
            </svg>
            <b>support-droit-social.pdf</b>
            <span style={{ fontSize: "12px", color: "var(--ink2)" }}>Visible J-2</span>
          </div>
          <div className="m-fichier">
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
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
            </svg>
            <b>Lien étudiants partagé</b>
            <span style={{ fontSize: "12px", color: "var(--ink2)" }}>214 vues</span>
          </div>
          <div className="m-btns" style={{ marginTop: "auto" }}>
            {d.btns.map((x, i) => (
              <Link key={i} href={x.lien ?? "#"} className={x.classe} style={x.style}>
                {x.btn}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
