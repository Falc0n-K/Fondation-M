import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Demande envoyée" };

// Maquette de référence : design/screens/universite__UnivConfirmation.jpg
export default async function UnivConfirmation() {
  return (
    <>
      <section
        className="m-card m-vide"
        style={{ maxWidth: "640px", margin: "40px auto 0", padding: "48px 40px" }}
      >
        <span className="m-ico" style={{ background: "#fbe9e1" }}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c9400c"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>{" "}
        <h1 className="m-h1">Votre demande est envoyée</h1>
        <p style={{ fontSize: "16px", lineHeight: "24px" }}>
          La Fondation l'étudie et vous répond sous 48 à 72 h, sur la plateforme et par e-mail. Demande n°
          0142.
        </p>
        <div className="m-delai">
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
          Réponse au plus tard le lundi 16 novembre
        </div>{" "}
        <Link href="/universite/demandes" className="m-btn m-btn--accent">
          Suivre ma demande
        </Link>
      </section>
    </>
  );
}
