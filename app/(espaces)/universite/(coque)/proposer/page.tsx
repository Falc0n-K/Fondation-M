import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Proposer un intervenant" };

// Maquette de référence : design/screens/universite__ProposerIntervenant.jpg
export default async function ProposerIntervenant() {
  const d = await getEcran("ProposerIntervenant");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Agrandir le tissage</p>
          <h1 className="m-h1">Proposer un intervenant de votre réseau</h1>
          <p className="m-sous">
            Un ancien étudiant, un partenaire, un enseignant vacataire : vous connaissez des parcours qui
            inspireront vos étudiants.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/universite" className="m-btn">
            Annuler
          </Link>
          <Link href="/universite" className="m-btn m-btn--accent">
            Envoyer à la Fondation
          </Link>
        </div>
      </header>
      <div className="f-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="f-sec">
            <h2>Qui proposez-vous&nbsp;?</h2>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="prenom-et-nom">Prénom et nom</label>
                <input id="prenom-et-nom" className="m-in" type="text" defaultValue="Dr Aminata Sow" />
              </div>
              <div className="m-champ">
                <label htmlFor="metier">Métier</label>
                <input id="metier" className="m-in" type="text" defaultValue="Médecin généraliste" />
              </div>
            </div>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="e-mail">E-mail</label>
                <input id="e-mail" className="m-in" type="email" defaultValue="aminata.sow@mail.com" />
              </div>
              <div className="m-champ">
                <label htmlFor="telephone">Téléphone</label>
                <input id="telephone" className="m-in" type="tel" defaultValue="+221 77 000 00 00" />
              </div>
            </div>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="ville">Ville</label>
                <input id="ville" className="m-in" type="text" defaultValue="Saint-Louis" />
              </div>
              <div className="m-champ">
                <label htmlFor="annees-d-experience">Années d'expérience</label>
                <select id="annees-d-experience" className="m-in">
                  <option>10 à 15 ans</option>
                  <option>5 à 10 ans</option>
                  <option>Plus de 15 ans</option>
                </select>
              </div>
            </div>
          </section>
          <section className="f-sec">
            <h2>Pourquoi cette personne&nbsp;?</h2>
            <div className="m-champ">
              <label htmlFor="son-lien-avec-vous">Son lien avec vous</label>
              <select id="son-lien-avec-vous" className="m-in">
                <option>Ancien étudiant de l'université</option>
                <option>Partenaire de l'université</option>
                <option>Enseignant vacataire</option>
                <option>Autre</option>
              </select>
            </div>
            <div className="m-champ">
              <label>Thèmes qu'elle peut aborder</label>
              <div className="m-pills">
                {d.boutons.map((x, i) => (
                  <button key={i} aria-pressed={x.presse}>
                    {x.bouton}
                  </button>
                ))}
              </div>
            </div>
            <div className="m-champ">
              <label htmlFor="ce-qu-elle-apporterait-aux-etu">Ce qu'elle apporterait aux étudiants</label>
              <textarea id="ce-qu-elle-apporterait-aux-etu"
                className="m-in"
                defaultValue="Ancienne étudiante de l'UGB, elle a ouvert son cabinet à 30 ans. Son parcours parle aux étudiants en santé."
              />
            </div>
          </section>
          <section className="f-sec">
            <h2>Son accord</h2>
            <label className="m-check" style={{ border: "0" }}>
              <input type="checkbox" defaultChecked />
              <span>Cette personne a accepté d'être contactée par la Fondation M.</span>
            </label>
            <p className="m-aide">
              La Fondation valide chaque profil avant toute intervention, même lorsqu'il est proposé par une
              université.
            </p>
          </section>
        </div>
        <aside className="f-aside">
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <p className="m-lab">Ce qui se passe ensuite</p>
            <ol className="p-tl">
              {d.elements.map((x, i) => (
                <li key={i}>
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </li>
              ))}
            </ol>
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p className="m-lab">Vos propositions</p>
            <div className="m-ligne">
              <p className="m-n">Dr Aminata Sow</p>
              <p className="m-s m-ok">Validée</p>
            </div>
            <div className="m-ligne">
              <p className="m-n">Ibrahima Gaye</p>
              <p className="m-s m-doux">En échange</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
