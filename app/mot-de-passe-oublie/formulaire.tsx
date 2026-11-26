"use client";

import Link from "next/link";
import { useState } from "react";

export function FormulaireOubli() {
  const [envoye, setEnvoye] = useState(false);
  const [email, setEmail] = useState("");
  const [erreur, setErreur] = useState("");
  if (envoye)
    return (
      <div className="a-head" role="status">
        <h1>Regardez votre boîte mail</h1>
        <p>
          Si un compte existe pour {email}, un lien vous attend pour choisir un nouveau mot de passe. Il reste valable une heure.
        </p>
        <p style={{ color: "var(--ink2)", fontSize: 14 }}>Rien reçu dans dix minutes ? Pensez aux courriers indésirables, ou écrivez à la Fondation.</p>
        <Link href="/connexion" className="a-btn a-btn--a" style={{ alignSelf: "flex-start", marginTop: 12 }}>
          Revenir à la connexion
        </Link>
      </div>
    );
  return (
    <>
      <div className="a-head">
        <h1>Mot de passe oublié</h1>
        <p>Indiquez l&apos;adresse e-mail de votre compte. Nous vous envoyons un lien pour en choisir un nouveau.</p>
      </div>
      <form
        className="a-form"
        style={{ flex: "none" }}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!/^\S+@\S+\.\S+$/.test(email)) {
            setErreur("Cette adresse ne semble pas complète. Elle ressemble à prenom@domaine.sn.");
            return;
          }
          setEnvoye(true);
        }}
      >
        <div className="a-f">
          <label htmlFor="email-oubli">Adresse e-mail</label>
          <input
            id="email-oubli"
            className="a-in"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErreur("");
            }}
            aria-invalid={!!erreur}
            aria-describedby={erreur ? "erreur-oubli" : undefined}
          />
          {erreur ? (
            <p id="erreur-oubli" style={{ color: "#a93409", fontSize: 13, fontWeight: 600 }}>
              {erreur}
            </p>
          ) : null}
        </div>
        <button type="submit" className="a-btn a-btn--a">
          Recevoir le lien
        </button>
      </form>
    </>
  );
}
