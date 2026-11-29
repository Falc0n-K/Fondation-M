"use client";

// États partagés des écrans : liste vide, erreur avec nouvel essai, squelettes de chargement.
// Les textes ne blâment jamais la personne : c'est la plateforme qui a trébuché, pas elle.
import Link from "next/link";
import { useEffect } from "react";

/* ------------------------------ Liste vide ------------------------------ */

type Action = { libelle: string; href: string };

/** Liste vide rassurante, avec une action utile quand il y en a une. */
export function Vide({ titre, texte, action, carte = false }: { titre: string; texte?: string; action?: Action; carte?: boolean }) {
  return (
    <div className={carte ? "m-card m-vide" : "m-vide"}>
      <b>{titre}</b>
      {texte ? <p>{texte}</p> : null}
      {action ? (
        <Link href={action.href} className="m-btn m-btn--petit">
          {action.libelle}
        </Link>
      ) : null}
    </div>
  );
}

/* -------------------------------- Erreur -------------------------------- */

export type PropsErreur = { error: unknown; reset: () => void; retry?: () => void };

/** Écran d'erreur d'un espace : « Réessayer » relance le segment, un lien ramène à l'accueil. */
export function EcranErreur({
  error, reset, retry, accueil, libelleAccueil, mobile = false,
}: PropsErreur & { accueil: string; libelleAccueil: string; mobile?: boolean }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  const reessayer = () => (retry ?? reset)();
  return (
    <section className={`q-etat${mobile ? " q-etat--mobile" : ""}`} role="alert" aria-labelledby="titre-erreur">
      <span className="m-ico" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7" />
          <path d="M20 4v4.7h-4.7" />
          <path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3" />
          <path d="M4 20v-4.7h4.7" />
        </svg>
      </span>
      <h1 id="titre-erreur" className="q-etat-titre">
        Un fil s&apos;est emmêlé de notre côté
      </h1>
      <p>
        Cette page n&apos;a pas pu s&apos;afficher. Rien n&apos;est perdu : ce que vous aviez enregistré est en sécurité. Un nouvel
        essai suffit souvent.
      </p>
      <div className="m-btns">
        <button type="button" className="m-btn m-btn--accent" onClick={reessayer}>
          Réessayer
        </button>
        <Link href={accueil} className="m-btn">
          {libelleAccueil}
        </Link>
      </div>
      <p className="m-note">Si cela recommence, la Fondation est là pour vous aider : contact@fondation-m.sn.</p>
    </section>
  );
}

/* ------------------------------ Squelettes ------------------------------ */

/** Squelette sobre d'un écran d'espace. Il n'apparaît qu'après un court délai, pour éviter tout clignotement. */
export function SqueletteEspace({ libelle = "Chargement de la page" }: { libelle?: string }) {
  return (
    <div className="q-squelette" role="status" aria-live="polite">
      <span className="m-vh">{libelle}</span>
      <div className="q-os q-os--titre" />
      <div className="q-os q-os--ligne" style={{ width: "40%" }} />
      <div className="q-os-grille" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="q-os q-os--carte" />
        ))}
      </div>
      <div className="q-os q-os--bloc" aria-hidden="true" />
    </div>
  );
}

/** Squelette mobile (étudiant) : une carte et deux boutons. */
export function SqueletteMobile() {
  return (
    <div className="q-squelette q-squelette--mobile" role="status" aria-live="polite">
      <span className="m-vh">Chargement</span>
      <div className="q-os q-os--titre" />
      <div className="q-os q-os--bloc" />
      <div className="q-os q-os--bouton" />
      <div className="q-os q-os--bouton" />
    </div>
  );
}
