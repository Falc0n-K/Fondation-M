import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : impact et indicateurs" };

// Maquette de référence : design/screens/fondation__Impact.jpg
export default async function Impact() {
  const d = await getEcran("Impact");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Fil après fil</p>
          <h1 className="m-h1">Voici l'impact de notre travail sur la jeunesse</h1>
          <p className="m-sous">
            Douze indicateurs, regroupés en quatre questions. Chiffres d'exemple, à remplacer par les données
            du pilote.
          </p>
        </div>
        <div className="m-btns">
          <label className="m-sel" style={{ flexDirection: "row", alignItems: "center", gap: "8px" }}>
            Période
            <select>
              <option>Ce trimestre</option>
              <option>Cette année</option>
            </select>
          </label>
          <Link href="/fondation/impact" className="m-btn m-btn--plein">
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
            Télécharger le rapport
          </Link>
        </div>
      </header>
      <div className="im-h">
        <h2>Combien de jeunes avons-nous touchés&nbsp;?</h2>
        <span>La portée</span>
      </div>
      <div className="im-g">
        <div className="m-card">
          <p className="m-lab">Jeunes émargés</p>
          <p className="m-big">1 284</p>
          <small>Présents réels, pas seulement inscrits</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Taux de présence</p>
          <p className="m-big">87 %</p>
          <div className="m-bar m-bar--a">
            <span style={{ width: "87%" }} />
          </div>
          <small>1 284 présents sur 1 476 inscrits</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Sessions</p>
          <p className="m-big">42</p>
          <small>Dans 5 universités et 4 régions</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Heures données</p>
          <p className="m-big">96 h</p>
          <small>Par 38 tisseurs de destin</small>
        </div>
      </div>
      <div className="im-h">
        <h2>Les rencontres ont-elles compté&nbsp;?</h2>
        <span>La qualité</span>
      </div>
      <div className="im-g">
        <div className="m-card">
          <p className="m-lab">Note des intervenants</p>
          <p className="m-big">4,6 / 5</p>
          <small>Sur 1 102 avis anonymes</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Gain de connaissance</p>
          <p className="m-big">+1,8 pt</p>
          <small>De 2,1 avant à 3,9 après, sur 5</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Prochaine étape définie</p>
          <p className="m-big">72 %</p>
          <div className="m-bar m-bar--a">
            <span style={{ width: "72%" }} />
          </div>
          <small>Stage, filière ou contact choisi</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Recommandation</p>
          <p className="m-big">91 %</p>
          <div className="m-bar m-bar--a">
            <span style={{ width: "91%" }} />
          </div>
          <small>Recommanderaient la session à un ami</small>
        </div>
      </div>
      <div className="im-h">
        <h2>Le dispositif fonctionne-t-il bien&nbsp;?</h2>
        <span>Le fonctionnement et l'effet durable</span>
      </div>
      <div className="im-g">
        <div className="m-card">
          <p className="m-lab">Délai de traitement</p>
          <p className="m-big">41 h</p>
          <small>Objectif : moins de 72 h</small>
        </div>
        {d.cards.map((x, i) => (
          <div key={i} className="m-card">
            <p className="m-lab">{x.lab}</p>
            <p className="m-big">{x.big}</p>
            <div className="m-bar m-bar--a">
              <span style={x.styleSpan} />
            </div>
            <small>{x.detail}</small>
          </div>
        ))}
      </div>
      <div className="im-h">
        <h2>Où le tissage a-t-il lieu&nbsp;?</h2>
        <span>La répartition par établissement et par secteur</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <p className="m-lab">Jeunes accompagnés par établissement</p>
          {d.hbars.map((x, i) => (
            <div key={i} className="m-hbar" style={{ gridTemplateColumns: "170px 1fr 48px" }}>
              <span>{x.texte}</span>
              <div className="m-bar">
                <span style={x.styleSpan} />
              </div>
              <b>{x.titre}</b>
            </div>
          ))}
        </div>
        <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <p className="m-lab">Rencontres par secteur des intervenants</p>
          {d.hbars2.map((x, i) => (
            <div key={i} className="m-hbar" style={{ gridTemplateColumns: "170px 1fr 48px" }}>
              <span>{x.texte}</span>
              <div className="m-bar m-bar--a">
                <span style={x.styleSpan} />
              </div>
              <b>{x.titre}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="m-card">
        <p className="m-lab" style={{ marginBottom: "10px" }}>
          Comment nous collectons chaque indicateur
        </p>
        <div className="m-table-wrap">
          <table className="m-table im-t">
            <thead>
              <tr>
                <th>Indicateur</th>
                <th>Définition</th>
                <th>Outil de collecte</th>
                <th>Moment</th>
                <th>Qui renseigne</th>
              </tr>
            </thead>
            <tbody>
              {d.lignes.map((x, i) => (
                <tr key={i}>
                  <td>{x.indicateur}</td>
                  <td>{x.definition}</td>
                  <td>{x.outilDeCollecte}</td>
                  <td>{x.moment}</td>
                  <td>{x.quiRenseigne}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
