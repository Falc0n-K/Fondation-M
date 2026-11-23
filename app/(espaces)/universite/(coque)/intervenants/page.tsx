import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Catalogue" };

// Maquette de référence : design/screens/universite__UnivCatalogue.jpg
export default async function UnivCatalogue() {
  const d = await getEcran("UnivCatalogue");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les tisseurs de destin</p>
          <h1 className="m-h1">Des parcours prêts à inspirer vos étudiants</h1>
          <p className="m-sous">
            Des professionnels validés par la Fondation. Vous choisissez un profil, la Fondation organise
            tout.
          </p>
        </div>
      </header>
      <div className="m-toolbar">
        <label className="m-search">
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
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input type="search" aria-label="Rechercher" placeholder="Métier, thème, ville" />
        </label>{" "}
        <div className="m-pills" role="group" aria-label="Thème">
          {d.boutons.map((x, i) => (
            <button key={i} aria-pressed={x.presse}>
              {x.bouton}
            </button>
          ))}
        </div>
      </div>
      <div className="m-cards">
        <article className="m-card m-pc">
          <div className="m-pc-top">
            <span className="m-av  m-av--l">FS</span>
            <div>
              <b>Fatou Sow</b>
              <span>Médecin urgentiste</span>
            </div>
          </div>
          <div className="m-tags">
            <span className="m-tag">Santé</span>
            <span className="m-tag">Orientation</span>
          </div>
          <div className="m-meta">
            <span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              Dakar
            </span>
          </div>
          <Link href="/universite/demandes/nouvelle" className="m-btn m-btn--petit">
            Demander cet intervenant
          </Link>
        </article>
        <article className="m-card m-pc">
          <div className="m-pc-top">
            <span className="m-av m-av--j m-av--l">MD</span>
            <div>
              <b>Mamadou Diallo</b>
              <span>Infirmier chef</span>
            </div>
          </div>
          <div className="m-tags">
            <span className="m-tag">Soins</span>
            <span className="m-tag">Métiers du soin</span>
          </div>
          <div className="m-meta">
            <span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              Saint-Louis
            </span>
          </div>
          <Link href="/universite/demandes/nouvelle" className="m-btn m-btn--petit">
            Demander cet intervenant
          </Link>
        </article>
        {d.cards.map((x, i) => (
          <article key={i} className="m-card m-pc">
            <div className="m-pc-top">
              <img className={x.classeImg} src={x.photo} alt={x.alt} />
              <div>
                <b>{x.titre}</b>
                <span>{x.texte}</span>
              </div>
            </div>
            <div className="m-tags">
              <span className="m-tag">{x.tag}</span>
              <span className="m-tag">{x.tag2}</span>
            </div>
            <div className="m-meta">
              <span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                {x.texte2}
              </span>
            </div>
            <Link href="/universite/demandes/nouvelle" className="m-btn m-btn--petit">
              Demander cet intervenant
            </Link>
          </article>
        ))}
      </div>
      <div className="m-info">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v6M12 7.5v.01" />
        </svg>
        <div>
          <b>Pourquoi pas de téléphone&nbsp;?</b>
          <p>Pour garantir le cadre de chaque intervention, la Fondation reste votre seul interlocuteur.</p>
        </div>
      </div>
    </>
  );
}
