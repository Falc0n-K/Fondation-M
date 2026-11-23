import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Intervenants" };

// Maquette de référence : design/screens/fondation__Intervenants.jpg
export default async function Intervenants() {
  const d = await getEcran("Intervenants");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Nos tisseurs de destin</p>
          <h1 className="m-h1">Celles et ceux qui donnent de leur temps</h1>
          <p className="m-sous">38 professionnels validés par la Fondation. Merci à chacun d'eux.</p>
        </div>
        <div className="m-btns">
          <button className="m-btn m-btn--accent" type="button">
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
              <path d="M12 5v14M5 12h14" />
            </svg>
            Inviter un intervenant
          </button>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        {d.boutons.map((x, i) => (
          <button key={i} role="tab" aria-selected={x.selected}>
            {x.bouton}
            <i>{x.pastille}</i>
          </button>
        ))}
      </div>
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
          <input type="search" aria-label="Rechercher un intervenant" placeholder="Nom, métier, thème" />
        </label>{" "}
        <label className="m-sel" style={{ flexDirection: "row", alignItems: "center", gap: "10px" }}>
          Thème
          <select>
            <option>Tous les thèmes</option>
            <option>Santé</option>
            <option>Numérique</option>
          </select>
        </label>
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
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
              12 sessions
            </span>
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
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,7 sur 5
            </span>
          </div>
          <Link href="/fondation/intervenants/fiche" className="m-btn m-btn--petit">
            Voir la fiche
          </Link>
        </article>
        <article className="m-card m-pc">
          <div className="m-pc-top">
            <span className="m-av m-av--t m-av--l">MD</span>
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
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
              5 sessions
            </span>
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
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,5 sur 5
            </span>
          </div>
          <Link href="/fondation/intervenants/fiche" className="m-btn m-btn--petit">
            Voir la fiche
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
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                {x.texte2}
              </span>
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
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                </svg>
                {x.texte3}
              </span>
            </div>
            <Link href="/fondation/intervenants/fiche" className="m-btn m-btn--petit">
              Voir la fiche
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
