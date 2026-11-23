import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Étudiant : émargement (mobile)" };

// Maquette de référence : design/screens/etudiant__EtuEmargement.jpg
export default async function EtuEmargement() {
  return (
    <div className="e m" style={{ flexWrap: "nowrap", padding: "0" }}>
      <div className="x">
        <div className="x-top">
          <small>Émargement</small>
          <h1>Droit et insertion</h1>
          <p>Mercredi 2 décembre, 15 h, amphi A, avec Baïla Diallo.</p>
        </div>
        <div className="x-body">
          <p style={{ fontWeight: "600" }}>
            Indique ta présence en 20 secondes. Ça nous aide à savoir combien de jeunes ont vraiment été
            touchés.
          </p>
          <div className="m-champ">
            <label>Prénom et nom</label>
            <input className="m-in" defaultValue="Awa Ndiaye" />
          </div>
          <div className="m-champ">
            <label>Numéro étudiant</label>
            <input className="m-in" defaultValue="P31 2024 0142" />
            <p className="m-aide">Il reste connu de ton université et de la Fondation seulement.</p>
          </div>
          <div className="m-champ">
            <label>Filière et année</label>
            <select className="m-in">
              <option>Licence 3, droit</option>
            </select>
          </div>{" "}
          <Link href="/etudiant/emargement/confirme" className="x-btn">
            Je suis présent
          </Link>
        </div>
      </div>
    </div>
  );
}
