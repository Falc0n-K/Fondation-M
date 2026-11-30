"use client";

import Link from "next/link";
import { useState } from "react";

const PROFILS = [
  {
    code: "universite",
    titre: "Une université",
    texte: "Vous demandez des tisseurs de destins pour vos étudiants, proposez des intervenants et suivez les sessions.",
    href: "/inscription/universite",
    bouton: "Inscrire mon université",
  },
  {
    code: "intervenant",
    titre: "Un professionnel",
    texte: "Vous partagez votre parcours bénévolement, lors de sessions organisées par la Fondation.",
    href: "/inscription/intervenant",
    bouton: "Devenir tisseur de destins",
  },
] as const;

// Maquette de référence : design/screens/onboarding__InscChoix.jpg
// Inscription libre pour les universités et les professionnels seulement. Les écoles et les bailleurs
// sont invités par la Fondation (décisions du 26 et du 27 novembre) : aucun parcours libre pour eux.
export function ChoixProfil() {
  const [choix, setChoix] = useState<(typeof PROFILS)[number]["code"]>("universite");
  const p = PROFILS.find((x) => x.code === choix)!;
  return (
    <>
      <fieldset className="a-form" style={{ flex: "none", gap: "12px", border: 0, padding: 0, margin: 0 }}>
        <legend className="m-vh">Votre profil</legend>
        {PROFILS.map((x) => (
          <label className="a-choice" key={x.code}>
            <input type="radio" name="profil" value={x.code} checked={choix === x.code} onChange={() => setChoix(x.code)} />
            <span>
              <b>{x.titre}</b>
              <p>{x.texte}</p>
            </span>
          </label>
        ))}
        <div className="a-choice" aria-disabled="true">
          <span>
            <b>
              Une entreprise{" "}
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#a93409", marginLeft: "6px" }}>Bientôt</span>
            </b>
            <p>Vous proposez des collaborateurs comme intervenants et suivez leur engagement.</p>
          </span>
        </div>
      </fieldset>
      <p style={{ color: "var(--ink2)", fontSize: 14 }}>
        Vous représentez une école, un lycée ou un bailleur ? L&apos;accès se fait sur invitation de la Fondation, qui vous envoie un lien personnel.{" "}
        <Link href="/contact" className="lien-btn" style={{ marginLeft: 4 }}>
          Écrire à la Fondation
        </Link>
      </p>
      <div className="a-actions" style={{ marginTop: "8px" }}>
        <span />
        <Link href={p.href} className="a-btn a-btn--a">
          {p.bouton}
        </Link>
      </div>
    </>
  );
}
