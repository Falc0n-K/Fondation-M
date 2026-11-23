import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Entreprise : accueil" };

// Maquette de référence : design/screens/entreprise__EntrepriseAccueil.jpg
export default async function EntrepriseAccueil() {
  const d = await getEcran("EntrepriseAccueil");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Fatou, merci de mettre vos talents au service des jeunes</h1>
          <p className="m-sous">
            Teranga Digital (exemple). Vos collaborateurs ont déjà inspiré 255 étudiants cette année.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/entreprise/proposer" className="m-btn m-btn--accent m-btn--petit">
            Proposer un collaborateur
          </Link>
        </div>
      </header>
      <h2 className="m-sec-t">
        Ce que vos équipes ont semé<small>Chaque heure donnée ouvre une porte à un étudiant.</small>
      </h2>
      <div className="m-kpis">
        {d.cards.map((x, i) => (
          <div key={i} className="m-card m-kpi2">
            <p className="m-lab">{x.lab}</p>
            <p className="m-big">{x.big}</p>
            <p className="m-evol">{x.evol}</p>
          </div>
        ))}
      </div>
      <div className="m-card">
        <div className="m-hd">
          <p className="m-lab">Vos collaborateurs tisseurs de destin</p>
          <Link href="/entreprise/proposer" className="m-btn m-btn--petit">
            Proposer un collaborateur
          </Link>
        </div>
        <div className="m-table-wrap">
          <table className="m-table">
            <thead>
              <tr>
                <th>Collaborateur</th>
                <th>Thèmes</th>
                <th>Statut</th>
                <th>Sessions</th>
                <th>Étudiants</th>
              </tr>
            </thead>
            <tbody>
              {d.lignes.map((x, i) => (
                <tr key={i}>
                  <td>
                    <span className="m-who">
                      <span className={x.classeAv}>{x.collaborateur}</span>
                      <span>
                        {x.collaborateur2}
                        <span className="m-sub">{x.collaborateur3}</span>
                      </span>
                    </span>
                  </td>
                  <td>{x.themes}</td>
                  <td>
                    <span className={x.classeSt}>{x.statut}</span>
                  </td>
                  <td>{x.sessions}</td>
                  <td>{x.etudiants}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="e-hero">
        <div>
          <b style={{ font: "800 20px/26px Schibsted Grotesk,sans-serif" }}>
            Un rapport à partager en interne
          </b>
          <p>Le bilan de l'engagement de vos équipes, prêt pour votre rapport RSE.</p>
        </div>
        <Link href="/entreprise" className="m-btn">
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
          Télécharger le bilan
        </Link>
      </div>
    </>
  );
}
