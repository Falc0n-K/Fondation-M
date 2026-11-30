"use client";

// Formulaire de contact du site : vérification à la sortie du champ, message d'erreur effacé dès la correction,
// envoi refusé tant qu'un champ obligatoire manque (le focus va alors sur le premier champ à reprendre).
// Démonstration : rien n'est envoyé, on mène à la page de confirmation.
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const PROFILS = [
  { cle: "universite", libelle: "Une université" },
  { cle: "ecole", libelle: "Un collège ou un lycée" },
  { cle: "professionnel", libelle: "Un professionnel" },
  { cle: "entreprise", libelle: "Une entreprise" },
  { cle: "partenaire", libelle: "Un partenaire financier" },
  { cle: "autre", libelle: "Autre" },
];

type Champ = "nom" | "email" | "message";
const verifier: Record<Champ, (v: string) => string> = {
  nom: (v) => (v.trim().length >= 2 ? "" : "Indiquez votre nom, pour que nous sachions à qui répondre."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Indiquez une adresse e-mail complète, sous la forme prenom.nom@domaine.sn."),
  message: (v) => (v.trim().length >= 10 ? "" : "Dites-nous en quelques mots ce qui vous amène."),
};

export function FormulaireContact() {
  const router = useRouter();
  const [valeurs, setValeurs] = useState<Record<Champ, string>>({ nom: "", email: "", message: "" });
  const [erreurs, setErreurs] = useState<Partial<Record<Champ, string>>>({});
  const [envoi, setEnvoi] = useState(false);
  const nomRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const profilRef = useRef<HTMLSelectElement>(null);

  // Profil choisi d'avance par le lien (/contact?profil=partenaire) : lu dans le navigateur pour garder la page statique.
  useEffect(() => {
    const profil = new URLSearchParams(window.location.search).get("profil");
    if (profilRef.current && PROFILS.some((p) => p.cle === profil)) profilRef.current.value = profil!;
  }, []);

  const changer = (c: Champ, v: string) => {
    setValeurs((x) => ({ ...x, [c]: v }));
    if (erreurs[c] && !verifier[c](v)) setErreurs((e) => ({ ...e, [c]: "" }));
  };
  const quitter = (c: Champ) => valeurs[c] && setErreurs((e) => ({ ...e, [c]: verifier[c](valeurs[c]) }));

  const envoyer = (e: React.FormEvent) => {
    e.preventDefault();
    const toutes = Object.fromEntries((Object.keys(verifier) as Champ[]).map((c) => [c, verifier[c](valeurs[c])])) as Record<Champ, string>;
    setErreurs(toutes);
    const premier = (Object.keys(toutes) as Champ[]).find((c) => toutes[c]);
    if (premier) return { nom: nomRef, email: emailRef, message: messageRef }[premier].current?.focus();
    setEnvoi(true);
    router.push("/contact/merci");
  };

  const aide = (c: Champ) =>
    erreurs[c] ? (
      <p id={`${c}-erreur`} className="s-erreur">
        {erreurs[c]}
      </p>
    ) : null;
  const attributs = (c: Champ) => ({
    id: c,
    name: c,
    value: valeurs[c],
    required: true,
    "aria-invalid": erreurs[c] ? true : undefined,
    "aria-describedby": erreurs[c] ? `${c}-erreur` : undefined,
    onBlur: () => quitter(c),
  });

  return (
    <form className="s-card s-form" aria-label="Formulaire de contact" noValidate onSubmit={envoyer} data-gere>
      <div className="s-field">
        <label htmlFor="profil">Vous êtes</label>
        <select className="s-in" id="profil" name="profil" defaultValue="universite" ref={profilRef}>
          {PROFILS.map((p) => (
            <option key={p.cle} value={p.cle}>
              {p.libelle}
            </option>
          ))}
        </select>
      </div>
      <div className="s-grid2" style={{ gap: "16px" }}>
        <div className="s-field">
          <label htmlFor="nom">Nom</label>
          <input className="s-in" autoComplete="name" ref={nomRef} {...attributs("nom")} onChange={(e) => changer("nom", e.target.value)} />
          {aide("nom")}
        </div>
        <div className="s-field">
          <label htmlFor="email">E-mail</label>
          <input
            className="s-in"
            type="email"
            autoComplete="email"
            inputMode="email"
            ref={emailRef}
            {...attributs("email")}
            onChange={(e) => changer("email", e.target.value)}
          />
          {aide("email")}
        </div>
      </div>
      <div className="s-field">
        <label htmlFor="message">Message</label>
        <textarea className="s-in" rows={6} ref={messageRef} {...attributs("message")} onChange={(e) => changer("message", e.target.value)} />
        {aide("message")}
      </div>
      <button type="submit" className="s-btn s-btn--a" style={{ alignSelf: "flex-start" }} disabled={envoi}>
        {envoi ? "Envoi en cours" : "Envoyer le message"}
      </button>
      <p className="s-note">Vos données servent uniquement à vous répondre.</p>
    </form>
  );
}
