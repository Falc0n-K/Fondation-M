import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Demandes bailleur" };

// Maquette de référence : design/screens/beta__BailleurDemandes.jpg
export default async function BailleurDemandes() {
  const d = await getEcran("BailleurDemandes");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos échanges avec la Fondation</p>
          <h1 className="m-h1">Mes demandes</h1>
          <p className="m-sous">Vos questions à la Fondation. Réponse sous 48 à 72 h.</p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/demandes/nouvelle" className="m-btn m-btn--accent">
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
            Nouvelle demande
          </Link>
        </div>
      </header>
      <div className="m-card">
        {d.lignes.map((x, i) => (
          <div key={i} className="m-ligne">
            <span className={x.classeAv}>{x.av}</span>
            <p className="m-n">{x.n}</p>
            <p className="m-t">{x.t}</p>
            <p className={x.classeP}>{x.s}</p>
            <button className="m-btn m-btn--petit" type="button">
              {x.btn}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
