"use client";

// Activation du compte d'une école invitée par la Fondation, en 3 étapes. Les noms et les textes
// viennent de l'établissement en cours d'activation (lien ?e=, gardé dans sessionStorage
// « fm-activation »), à défaut du lycée Les Manguiers. Les champs à saisir partent vides.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { heure, jourLong } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { ETAPES_ACTIV } from "./cote";
import { CaseA, ChampA, effacerBrouillon, erreurMotDePasse, lireBrouillon, Progression, requis, ResumeErreurs, RetourA, useBrouillon, useGarde } from "./formulaire";

const CLE = "fm-activation-ecole";
const NIVEAUX = ["Collège", "Seconde", "Première", "Terminale", "Post-bac"];
const FILIERES = ["Scientifique", "Littéraire", "Économique", "Technique", "Professionnelle"];
const EFFECTIFS = ["Moins de 200", "200 à 500 élèves", "Plus de 500"];

/** L'établissement en cours d'activation. */
export function useEtabActive() {
  const m = useMonde();
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    let v: string | null = new URLSearchParams(window.location.search).get("e");
    try {
      if (v) sessionStorage.setItem("fm-activation", v);
      else v = sessionStorage.getItem("fm-activation");
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- établissement relu après l'hydratation
    setId(v);
  }, []);
  return m.etablissements.find((e) => e.id === id) ?? M.etablissement(m, "manguiers");
}

const liste = (v: string | undefined) => (v ? v.split("|").filter(Boolean) : []);

export function AsideBienvenue() {
  const m = useMonde();
  const e = useEtabActive();
  const ref = M.referentDe(m, e.id);
  return <>Bienvenue, {M.salutation(ref)}. Vos élèves vont rencontrer des parcours réels.</>;
}

export function InvitationRecue() {
  const e = useEtabActive();
  return <span>Invitation reçue le {jourLong(e.inviteLe).replace(/^\S+ /, "")}</span>;
}

export function EtapeMotDePasse() {
  const m = useMonde();
  const router = useRouter();
  const e = useEtabActive();
  const ref = M.referentDe(m, e.id);
  const par = M.invitePar(m, e);
  const { b, maj } = useBrouillon(CLE);
  const g = useGarde({
    "ae-mdp": erreurMotDePasse(b.mdp ?? ""),
    "ae-mdp2": b.mdp2 && b.mdp2 === b.mdp ? null : "Les deux mots de passe doivent être identiques.",
    "ae-charte": b.charte === "true" ? null : "Acceptez la charte pour activer votre compte.",
  });
  return (
    <>
      <Progression etapes={ETAPES_ACTIV} courante={0} note="Étape 1 sur 3" />
      <div className="a-head">
        <h1>Choisissez votre mot de passe</h1>
        <p>Votre adresse est déjà renseignée par la Fondation.</p>
      </div>
      <form
        className="a-form"
        noValidate
        onSubmit={(ev) => {
          ev.preventDefault();
          if (g.valider()) router.push("/activer/ecole/profil");
        }}
      >
        <ChampA id="ae-email" libelle="Adresse e-mail" type="email" valeur={ref.email} onChange={() => {}} lecture aide={`Invitation envoyée par ${M.nomComplet(par)}, au nom de la Fondation.`} />
        <ChampA id="ae-mdp" libelle="Mot de passe" type="password" valeur={b.mdp ?? ""} onChange={(v) => maj("mdp", v)} onBlur={() => g.quitter("ae-mdp")} erreur={g.visible("ae-mdp")} requis autoComplete="new-password" aide="10 caractères au moins." />
        <ChampA id="ae-mdp2" libelle="Confirmer le mot de passe" type="password" valeur={b.mdp2 ?? ""} onChange={(v) => maj("mdp2", v)} onBlur={() => g.quitter("ae-mdp2")} erreur={g.visible("ae-mdp2")} requis autoComplete="new-password" />
        <CaseA id="ae-charte" coche={b.charte === "true"} onChange={(v) => maj("charte", String(v))} erreur={g.visible("ae-charte")}>
          J&apos;accepte la charte des établissements partenaires : un adulte de l&apos;école est présent à chaque session, et l&apos;école recueille l&apos;autorisation des parents.
        </CaseA>
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <div className="a-actions">
          <span />
          <button type="submit" className="a-btn a-btn--a">
            Continuer vers le profil
          </button>
        </div>
      </form>
    </>
  );
}

function Puces({ id, legende, options, valeur, onChange, erreur }: { id: string; legende: string; options: string[]; valeur: string[]; onChange: (v: string[]) => void; erreur?: string | null }) {
  return (
    <fieldset className="a-f" style={{ border: 0, padding: 0, margin: 0 }} aria-describedby={erreur ? `${id}-err` : undefined}>
      <legend className="l" style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
        {legende}
      </legend>
      <div className="a-chips" id={id} tabIndex={-1}>
        {options.map((x) => (
          <label key={x}>
            <input type="checkbox" checked={valeur.includes(x)} onChange={(e) => onChange(e.target.checked ? [...valeur, x] : valeur.filter((y) => y !== x))} />
            {x}
          </label>
        ))}
      </div>
      {erreur ? (
        <small id={`${id}-err`} className="a-err">
          {erreur}
        </small>
      ) : null}
    </fieldset>
  );
}

export function EtapeProfilEcole() {
  const router = useRouter();
  const e = useEtabActive();
  const { b, maj, pret } = useBrouillon(CLE);
  // Nom et ville viennent de l'invitation ; l'école peut les corriger.
  useEffect(() => {
    if (!pret) return;
    if (b.nom === undefined) maj("nom", e.nom);
    if (b.ville === undefined) maj("ville", e.ville);
  }, [pret, b.nom, b.ville, e.nom, e.ville, maj]);
  const niveaux = liste(b.niveaux);
  const g = useGarde({
    "ap-nom": requis(b.nom, "Indiquez le nom de l'établissement."),
    "ap-ville": requis(b.ville, "Indiquez la ville."),
    "ap-niveaux": niveaux.length ? null : "Choisissez au moins un niveau.",
    "ap-effectif": requis(b.effectif, "Choisissez une fourchette, même approximative."),
  });
  return (
    <>
      <Progression etapes={ETAPES_ACTIV} courante={1} note="Étape 2 sur 3" />
      <div className="a-head">
        <h1>Le profil de votre école</h1>
        <p>Vous pourrez le modifier à tout moment.</p>
      </div>
      <form
        className="a-form"
        noValidate
        onSubmit={(ev) => {
          ev.preventDefault();
          if (g.valider()) router.push("/activer/ecole/validation");
        }}
      >
        <div className="a-row">
          <ChampA id="ap-nom" libelle="Établissement" valeur={b.nom ?? ""} onChange={(v) => maj("nom", v)} onBlur={() => g.quitter("ap-nom")} erreur={g.visible("ap-nom")} requis />
          <ChampA id="ap-ville" libelle="Ville" valeur={b.ville ?? ""} onChange={(v) => maj("ville", v)} onBlur={() => g.quitter("ap-ville")} erreur={g.visible("ap-ville")} requis />
        </div>
        <Puces id="ap-niveaux" legende="Niveaux accueillis" options={NIVEAUX} valeur={niveaux} onChange={(v) => maj("niveaux", v.join("|"))} erreur={g.visible("ap-niveaux")} />
        <Puces id="ap-filieres" legende="Filières (facultatif)" options={FILIERES} valeur={liste(b.filieres)} onChange={(v) => maj("filieres", v.join("|"))} />
        <div className="a-row">
          <ChampA id="ap-tel" libelle="Contact de l'école (facultatif)" type="tel" inputMode="tel" valeur={b.telephone ?? ""} onChange={(v) => maj("telephone", v)} aide="Le standard, visible par la Fondation seulement." />
          <ChampA id="ap-effectif" libelle="Effectif concerné" valeur={b.effectif ?? ""} onChange={(v) => { maj("effectif", v); g.quitter("ap-effectif"); }} erreur={g.visible("ap-effectif")} requis options={EFFECTIFS} />
        </div>
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <div className="a-actions">
          <RetourA href="/activer/ecole" />
          <button type="submit" className="a-btn a-btn--a">
            Envoyer à la Fondation
          </button>
        </div>
      </form>
    </>
  );
}

/** Dernière étape : le compte passe « à valider » côté Fondation, avec le profil saisi. */
export function ValidationEcole() {
  const m = useMonde();
  const decider = useDecider();
  const e = useEtabActive();
  const ref = M.referentDe(m, e.id);
  const fait = useRef(false);
  useEffect(() => {
    if (fait.current || e.statutCompte !== "invite") return;
    const b = lireBrouillon(CLE);
    fait.current = true;
    decider(
      {
        type: "activerEtablissement",
        etablissementId: e.id,
        profil: { niveaux: liste(b.niveaux), filieres: liste(b.filieres), effectif: b.effectif ?? "", telephone: b.telephone ?? "" },
        acteur: { nom: ref.affichage, espace: "etablissement" },
      },
      `Compte de ${e.nom} activé. La Fondation le valide sous 48 h.`,
    );
    effacerBrouillon(CLE);
  }, [e, ref.affichage, decider]);
  const active = e.activeLe ? `Aujourd'hui, ${heure(e.activeLe)}` : "Aujourd'hui";
  const valide = e.statutCompte === "valide";
  return (
    <>
      <div className="a-head">
        <h1>Merci, {M.salutation(ref)}.</h1>
        <p>La Fondation valide votre établissement sous 48 h. Vous recevez un e-mail dès que c&apos;est fait.</p>
      </div>
      <div className="a-form">
        <ol className="a-tl">
          <li data-e="fait">
            <b>Compte activé</b>
            <small>{active}</small>
          </li>
          <li data-e="fait">
            <b>Profil de l&apos;école envoyé</b>
            <small>{active}</small>
          </li>
          <li data-e={valide ? "fait" : "cours"}>
            <b>Validation par la Fondation</b>
            <small>{valide ? "C'est fait, merci" : "Sous 48 h"}</small>
          </li>
          <li data-e={valide ? "cours" : "avenir"}>
            <b>École active</b>
            <small>Vous pouvez demander une session à la Fondation</small>
          </li>
        </ol>
        <div className="a-actions">
          <span />
          <Link href="/etablissement/eleves" className="a-btn a-btn--a">
            Enregistrer mes élèves dès maintenant
          </Link>
        </div>
      </div>
    </>
  );
}
