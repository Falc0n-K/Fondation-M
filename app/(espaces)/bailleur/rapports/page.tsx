import type { Metadata } from "next";
import { RapportsPublies } from "@/components/fondation/rapport";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Rapports" };

// Maquette de référence : design/screens/beta__BailleurRapports.jpg
export default async function BailleurRapports() {
  const d = await getEcran("BailleurRapports");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos rapports d'impact</p>
          <h1 className="m-h1">Des chiffres, et surtout des visages</h1>
          <p className="m-sous">Les rapports d'impact préparés par la Fondation pour vos programmes.</p>
        </div>
      </header>
      <RapportsPublies />
      <div className="m-cards">
        {d.cards.map((x, i) => (
          <article key={i} className="m-card m-pc">
            <span className="m-ico">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 3H6v18h12V7zM14 3v4h4" />
              </svg>
            </span>
            <div>
              <b>{x.titre}</b>
              <p className="m-aide">{x.aide}</p>
            </div>
            <button className="m-btn m-btn--petit" type="button">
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
              Télécharger le PDF
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
