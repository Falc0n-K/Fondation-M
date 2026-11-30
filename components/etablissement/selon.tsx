"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useEtablissement } from "@/lib/demo/etablissement";

/** Recharge la page quand on change d'établissement de démonstration (formulaires remis à zéro). */
export function ParEtablissement({ children }: { children: React.ReactNode }) {
  const { id } = useEtablissement();
  return <Fragment key={id}>{children}</Fragment>;
}

/** Affiche la version de la page propre au type d'établissement : collège ou lycée, ou enseignement supérieur. */
export function SelonType({ scolaire, superieur }: { scolaire: React.ReactNode; superieur: React.ReactNode }) {
  const { id, scolaire: estScolaire } = useEtablissement();
  return <Fragment key={id}>{estScolaire ? scolaire : superieur}</Fragment>;
}

/** Page réservée à un type d'établissement : explication humaine et chemin de retour, sans impasse. */
export function Reserve({ pour, children }: { pour: "scolaire" | "superieur"; children: React.ReactNode }) {
  const { id, scolaire, etab } = useEtablissement();
  if ((pour === "scolaire") === scolaire) return <Fragment key={id}>{children}</Fragment>;
  return (
    <section className="m-card m-vide" style={{ marginTop: 24 }}>
      <b>
        {pour === "scolaire"
          ? `Cette page sert aux collèges et lycées, qui inscrivent eux-mêmes leurs élèves mineurs.`
          : `Cette page sert aux universités et écoles supérieures, dont les étudiants émargent par QR code.`}
      </b>
      <p>
        {pour === "scolaire"
          ? `À ${etab.nom}, vos étudiants s'inscrivent par le lien de la session : vous n'avez aucune liste à tenir.`
          : `À ${etab.nom}, vous émargez vos élèves sur la feuille de présence de la session.`}
      </p>
      <Link href="/etablissement/sessions" className="m-btn m-btn--accent">
        Voir mes sessions
      </Link>
    </section>
  );
}
