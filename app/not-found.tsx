import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false, follow: false } };

// Page introuvable : chaleureuse, sans reproche, avec deux chemins pour repartir.
export default function PageIntrouvable() {
  return (
    <main className="q-page" id="contenu">
      <section className="q-etat q-etat--large" aria-labelledby="titre-introuvable">
        <span className="m-ico" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 22 22" fill="none">
            <g stroke="#c9400c" strokeWidth="2.2" strokeLinecap="round">
              <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
            </g>
          </svg>
        </span>
        <p className="m-eye">Page introuvable</p>
        <h1 id="titre-introuvable" className="q-etat-titre">
          Ce fil-là ne mène nulle part, pour l&apos;instant
        </h1>
        <p>
          La page que vous cherchez a peut-être changé d&apos;adresse, ou le lien reçu était incomplet. Ce n&apos;est pas grave :
          chaque jour, des tisseurs et des jeunes se retrouvent ici, et votre place vous attend.
        </p>
        <div className="m-btns">
          <Link href="/connexion" className="m-btn m-btn--accent">
            Me connecter à mon espace
          </Link>
          <Link href="/" className="m-btn">
            Découvrir Les tisseurs de destins
          </Link>
        </div>
        <p className="m-note">
          Vous avez scanné un QR code de session ? Demandez à votre établissement le lien du jour, il vous mènera au bon endroit.
        </p>
      </section>
    </main>
  );
}
