"use client";

// Dernier filet : remplace la mise en page racine quand elle-même n'a pas pu s'afficher.
// Il doit fournir ses propres <html> et <body>, et ses styles.
import "./globals.css";
import { useEffect } from "react";

type Props = { error: unknown; reset: () => void; retry?: () => void };

export default function ErreurGlobale({ error, reset, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <html lang="fr">
      <body>
        <title>Un fil s&apos;est emmêlé · Fondation M</title>
        <main className="q-page">
          <section className="q-etat" role="alert" aria-labelledby="titre-erreur-globale">
            <p className="m-eye">Fondation M</p>
            <h1 id="titre-erreur-globale" className="q-etat-titre">
              Un fil s&apos;est emmêlé de notre côté
            </h1>
            <p>
              La plateforme n&apos;a pas pu s&apos;afficher. Vous n&apos;y êtes pour rien, et ce que vous aviez enregistré est en
              sécurité. Un nouvel essai suffit souvent.
            </p>
            <div className="m-btns">
              <button type="button" className="m-btn m-btn--accent" onClick={() => (retry ?? reset)()}>
                Réessayer
              </button>
              {/* Lien complet volontaire : la navigation du routeur peut être indisponible ici. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="m-btn">
                Revenir à l&apos;accueil du site
              </a>
            </div>
            <p className="m-note">Si cela recommence, écrivez-nous : contact@fondation-m.sn.</p>
          </section>
        </main>
      </body>
    </html>
  );
}
