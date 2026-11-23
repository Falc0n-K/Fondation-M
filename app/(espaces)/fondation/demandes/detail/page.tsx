import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Détail d'une demande" };

// Maquette de référence : design/screens/fondation__DemandeDetail.jpg
export default async function DemandeDetail() {
  const d = await getEcran("DemandeDetail");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/demandes">Demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Demande 0142</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Une demande à tisser</p>
          <h1 className="m-h1">Métiers de la santé</h1>
          <p className="m-sous">Université Gaston Berger, demande 0142, reçue le 11 novembre à 8 h.</p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/demandes" className="m-btn">
            Décliner la demande
          </Link>
          <Link href="/fondation/demandes/proposer" className="m-btn m-btn--accent">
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
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
            Proposer l'intervenant
          </Link>
        </div>
      </header>
      <div className="m-delai" style={{ alignSelf: "flex-start" }}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#c9400c"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        Échéance dans 6 h : réponse promise sous 72 h
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div
          style={{ flex: "2 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p className="m-lab">La demande</p>
            <dl className="m-dl">
              <dt>Thème</dt>
              <dd>Métiers de la santé</dd>
              <dt>Public</dt>
              <dd>Une promotion entière, licence 2</dd>
              <dt>Places</dt>
              <dd>40</dd>
              <dt>Date souhaitée</dt>
              <dd>Vendredi 4 décembre, 15 h (heure de Dakar)</dd>
              <dt>Lieu</dt>
              <dd>Amphithéâtre B, campus de Saint-Louis</dd>
              <dt>Documents</dt>
              <dd>programme-promotion.pdf</dd>
            </dl>
            <hr className="m-sep" />
            <p className="m-lab">Précisions de l'université</p>
            <p className="m-quote">
              Nos étudiants hésitent entre médecine, soins infirmiers et pharmacie. Nous aimerions un regard
              concret sur le quotidien de ces métiers.
            </p>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="m-hd">
              <p className="m-lab">Intervenants compatibles</p>
              <Link href="/fondation/intervenants" className="m-btn m-btn--petit">
                Voir tout le catalogue
              </Link>
            </div>{" "}
            <label className="m-choice">
              <input type="radio" name="int" defaultChecked />
              <span style={{ flex: "1", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span className="m-av  m-av--l">FS</span>
                <span style={{ flex: "1" }}>
                  <b>Fatou Sow</b>
                  <p>Médecin urgentiste, Dakar</p>
                  <span className="m-meta" style={{ marginTop: "6px" }}>
                    <span>12 sessions, note 4,7</span>
                  </span>
                </span>
              </span>
              <div className="m-tags">
                <span className="m-tag">Santé publique</span>
                <span className="m-tag">Orientation</span>
              </div>
            </label>
            <label className="m-choice">
              <input type="radio" name="int" />
              <span style={{ flex: "1", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span className="m-av m-av--j m-av--l">MD</span>
                <span style={{ flex: "1" }}>
                  <b>Mamadou Diallo</b>
                  <p>Infirmier chef, Saint-Louis</p>
                  <span className="m-meta" style={{ marginTop: "6px" }}>
                    <span>5 sessions, note 4,5</span>
                  </span>
                </span>
              </span>
              <div className="m-tags">
                <span className="m-tag">Soins infirmiers</span>
                <span className="m-tag">Métiers du soin</span>
              </div>
            </label>
            <label className="m-choice">
              <input type="radio" name="int" />
              <span style={{ flex: "1", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <img className="m-av m-av--t m-av--l" src="/images/intervenants/khady.jpg" alt="Khady Ba" />
                <span style={{ flex: "1" }}>
                  <b>Khady Ba</b>
                  <p>Pharmacienne</p>
                  <span className="m-meta" style={{ marginTop: "6px" }}>
                    <span>Nouvelle intervenante</span>
                  </span>
                </span>
              </span>
              <div className="m-tags">
                <span className="m-tag">Pharmacie</span>
                <span className="m-tag">Entrepreneuriat</span>
              </div>
            </label>
          </section>
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: "16px" }}>
              Historique
            </p>
            <ol className="m-frise">
              {d.elements.map((x, i) => (
                <li key={i} data-e={x.dE}>
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </li>
              ))}
            </ol>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">Note interne</p>{" "}
            <textarea
              className="m-in"
              aria-label="Note interne"
              placeholder="Visible par l'équipe de la Fondation seulement"
            />
            <button className="m-btn m-btn--petit" type="button">
              Ajouter la note
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}
