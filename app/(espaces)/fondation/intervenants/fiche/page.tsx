import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fiche intervenant" };

// Maquette de référence : design/screens/fondation__IntervenantFiche.jpg
export default async function IntervenantFiche() {
  const d = await getEcran("IntervenantFiche");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/intervenants">Intervenants</Link>
        <span aria-hidden="true">/</span>
        <Link href="/fondation/intervenants">Candidatures</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Khady Ba</span>
      </nav>
      <header className="m-head">
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <img className="m-av m-av--t m-av--xl" src="/images/intervenants/khady.jpg" alt="Khady Ba" />
          <div>
            <h1 className="m-h1">Khady Ba</h1>
            <p className="m-sous">Pharmacienne d'officine, Thiès. Candidature reçue le 9 novembre.</p>
          </div>
        </div>
        <div className="m-btns">
          <Link href="/fondation/intervenants" className="m-btn">
            Refuser
          </Link>
          <Link href="/fondation/intervenants" className="m-btn">
            Demander un complément
          </Link>
          <Link href="/fondation/intervenants" className="m-btn m-btn--accent">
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
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Valider le profil
          </Link>
        </div>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 560px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {d.labs.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.lab}
              </p>
            ))}
            <div className="m-tags" style={{ marginBottom: "12px" }}>
              <span className="m-tag">Santé, officine indépendante</span>
            </div>
            <p className="m-lab">Thèmes proposés</p>
            <div className="m-tags">
              {d.tags.map((x, i) => (
                <span key={i} className="m-tag">
                  {x.tag}
                </span>
              ))}
            </div>
            <p className="m-lab">Formats</p>
            <div className="m-tags">
              {d.tags2.map((x, i) => (
                <span key={i} className="m-tag">
                  {x.tag}
                </span>
              ))}
            </div>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <p className="m-lab">Parcours</p>
            <ol className="m-frise">
              {d.elements.map((x, i) => (
                <li key={i} data-e="fait">
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">Coordonnées</p>
            <p className="m-aide">
              Visibles par l'équipe de la Fondation seulement. Jamais transmises aux universités ni aux
              étudiants.
            </p>
            <dl className="m-dl" style={{ gridTemplateColumns: "90px 1fr" }}>
              <dt>E-mail</dt>
              <dd>khady.ba@pharmacie-rossbethio.sn</dd>
              <dt>Téléphone</dt>
              <dd>+221 77 412 08 36</dd>
              <dt>Ville</dt>
              <dd>Thiès</dd>
            </dl>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">Vérifications</p>{" "}
            {d.checks.map((x, i) => (
              <label key={i} className="m-check">
                <input type="checkbox" defaultChecked={x.checked} />
                <span>{x.texte}</span>
              </label>
            ))}
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {d.labs2.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.lab}
              </p>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}
