import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Mes demandes vide" };

// Maquette de référence : design/screens/universite__UnivDemandesVide.jpg
export default async function UnivDemandesVide() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos demandes</p>
          <h1 className="m-h1">Votre première rencontre commence ici</h1>
          <p className="m-sous">
            Faites une demande, la Fondation trouve le bon tisseur de destins pour vos étudiants.
          </p>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        <button role="tab" aria-selected="true">
          En cours <i>0</i>
        </button>
        <button role="tab" aria-selected="false">
          Passées <i>0</i>
        </button>
      </div>
      <section className="m-card m-vide">
        <span className="m-ico">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 4h16v12H8l-4 4z" />
          </svg>
        </span>
        <h2 className="m-h2">Aucune demande pour l'instant</h2>
        <p>
          Dites à la Fondation de quoi vos étudiants ont besoin. Elle vous propose un professionnel sous 48 à
          72 h.
        </p>
        <Link href="/etablissement/demandes/nouvelle" className="m-btn m-btn--accent">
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
          Demander un intervenant
        </Link>
      </section>
    </>
  );
}
