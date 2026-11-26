import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Inviter un établissement" };

// Maquette de référence : design/screens/fondation__InviterEcole.jpg
export default async function InviterEcole() {
  const d = await getEcran("InviterEcole");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Agrandir le tissage</p>
          <h1 className="m-h1">Inviter un établissement</h1>
          <p className="m-sous">
            La Fondation invite le référent. Il active son compte, complète le profil de l'école, puis la
            Fondation valide.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/etablissements" className="m-btn">
            Annuler
          </Link>
          <Link href="/fondation/administration/validations" className="m-btn m-btn--accent m-btn--petit">
            Envoyer l'invitation
          </Link>
        </div>
      </header>
      <div className="x-2">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="x-sec">
            <h2>L'établissement</h2>
            <div className="x-r2">
              <div className="m-champ">
                <label>Nom</label>
                <input className="m-in" type="text" defaultValue="Lycée Les Manguiers, Dakar" />
              </div>
              <div className="m-champ">
                <label>Type</label>
                <select className="m-in">
                  <option>Lycée</option>
                  <option>Collège</option>
                  <option>Université</option>
                  <option>École primaire</option>
                  <option>Institut de formation</option>
                </select>
              </div>
            </div>
            <div className="x-r2">
              <div className="m-champ">
                <label>Ville</label>
                <input className="m-in" type="text" defaultValue="Dakar" />
              </div>
              <div className="m-champ">
                <label>Adresse</label>
                <input className="m-in" type="text" defaultValue="Route de la Corniche Ouest, Dakar" />
                <p className="m-aide">Sert à proposer les intervenants les plus proches.</p>
              </div>
            </div>
          </section>
          <section className="x-sec">
            <h2>Le référent</h2>
            <div className="x-r2">
              <div className="m-champ">
                <label>Civilité et nom</label>
                <input className="m-in" type="text" defaultValue="Mme Lemare" />
              </div>
              <div className="m-champ">
                <label>Fonction</label>
                <input className="m-in" type="text" defaultValue="Référente orientation" />
              </div>
            </div>
            <div className="x-r2">
              <div className="m-champ">
                <label>E-mail</label>
                <input className="m-in" type="email" defaultValue="referente@lycee-exemple.sn" />
              </div>
              <div className="m-champ">
                <label>Téléphone</label>
                <input className="m-in" type="tel" defaultValue="+221 77 000 00 00" />
              </div>
            </div>
            <div className="m-champ">
              <label>Message d'accompagnement</label>
              <textarea
                className="m-in"
                defaultValue="Bonjour Madame Lemare, nous serions heureux d'accueillir vos élèves dans le programme Les tisseurs de destin. Ce lien vous permet d'activer votre compte en quelques minutes."
              />
            </div>
          </section>
        </div>
        <aside className="x-aside">
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">Les étapes</p>
            <ol className="x-tl">
              {d.elements.map((x, i) => (
                <li key={i} data-e={x.dE}>
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </li>
              ))}
            </ol>
          </div>
          <div className="m-card">
            <p className="m-lab" style={{ marginBottom: "8px" }}>
              Invitations en cours
            </p>
            <div className="m-ligne">
              <p className="m-n">Lycée Les Manguiers</p>
              <p className="m-s m-alerte">Profil à valider</p>
            </div>
            <div className="m-ligne">
              <p className="m-n">Collège Les Filaos</p>
              <p className="m-s m-doux">Lien envoyé, J-5</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
