import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "École : suivi d'un élève" };

// Maquette de référence : design/screens/ecole__EcoleSuiviEleve.jpg
export default async function EcoleSuiviEleve() {
  const d = await getEcran("EcoleSuiviEleve");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Suivre chaque fil</p>
          <h1 className="m-h1">Le parcours d'Awa Ndiaye</h1>
          <p className="m-sous">
            Les sessions qu'elle a suivies et sa présence. Ce qu'elle écrit dans ses évaluations reste anonyme.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/ecole/eleves" className="m-btn">
            Retour aux élèves
          </Link>
          <Link href="/ecole/demander" className="m-btn m-btn--accent m-btn--petit">
            Demander une session pour Awa
          </Link>
        </div>
      </header>
      <div className="su-head">
        <span className="su-ini">AN</span>
        <div>
          <b style={{ font: "800 22px/26px Schibsted Grotesk,sans-serif" }}>Awa Ndiaye</b>
          <p className="m-note">Terminale L · filière visée : droit · autorisation parentale reçue</p>
        </div>
        <div className="su-k">
          {d.spans.map((x, i) => (
            <span key={i}>
              <b>{x.titre}</b>
              {x.texte}
            </span>
          ))}
        </div>
      </div>
      <div className="su-tl">
        <p className="m-lab" style={{ marginBottom: "6px" }}>
          Son fil
        </p>
        <div className="su-it">
          <p>
            <b>3 déc. 2026</b>
            <small />
          </p>
          <img
            src="/images/intervenants/baila.jpg"
            alt="Baïla Diallo"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Le droit, un métier pour qui&nbsp;?</b>
            <small>Avec Baïla Diallo</small>
          </div>
          <span className="x-chip " style={{ justifySelf: "end" }}>
            À venir
          </span>
        </div>
        <div className="su-it">
          <p>
            <b>12 nov. 2026</b>
            <small />
          </p>
          <img
            src="/images/intervenants/rokhaya.jpg"
            alt="Rokhaya Gueye"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Réussir son premier entretien</b>
            <small>Avec Rokhaya Gueye</small>
          </div>
          <span className="x-chip x-chip--ok" style={{ justifySelf: "end" }}>
            Présente
          </span>
        </div>
        <div className="su-it">
          <p>
            <b>21 oct. 2026</b>
            <small />
          </p>
          <img
            src="/images/intervenants/khady.jpg"
            alt="Khady Ba"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Les études de pharmacie</b>
            <small>Avec Khady Ba</small>
          </div>
          <span className="x-chip x-chip--ok" style={{ justifySelf: "end" }}>
            Présente
          </span>
        </div>
      </div>
      <p className="m-note">
        Ce que les élèves écrivent dans leurs évaluations reste anonyme : vous le retrouvez dans le bilan de
        chaque session, jamais sur la fiche d'un élève.
      </p>
    </>
  );
}
