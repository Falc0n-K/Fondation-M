"use client";

// Inscription d'une université, en 5 étapes. Les réponses vivent dans un brouillon entre les étapes ;
// l'étape « justificatif » crée l'établissement « à valider » dans l'état de démo.
// Preuve du rôle (décision du 27 novembre) : e-mail au domaine de l'université (une adresse hors
// domaine ne bloque pas mais pose un signalement), lettre de désignation signée déposée en PDF,
// puis appel au standard par la Fondation avant de cocher « rôle du référent vérifié ».
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { heure } from "@/lib/dates";
import * as M from "@/lib/moteur";
import {
  CaseA,
  ChampA,
  effacerBrouillon,
  erreurEmail,
  erreurMotDePasse,
  Progression,
  requis,
  ResumeErreurs,
  RetourA,
  useBrouillon,
  useGarde,
} from "./formulaire";

const CLE = "fm-inscription-universite";
const CLE_ENVOI = "fm-inscription-universite-envoyee";
import { ETAPES_UNIV } from "./cote";
const EFFECTIFS = ["Moins de 500", "500 à 2 000", "Plus de 2 000"];
const SIGNATAIRES = ["Le recteur", "Le doyen", "Le chef de service"];
const MAX_OCTETS = 10 * 1024 * 1024;

type Envoi = { id: string; prenom: string; universite: string; horsDomaine: boolean };

function lireEnvoi(): Envoi | null {
  try {
    return JSON.parse(sessionStorage.getItem(CLE_ENVOI) ?? "null") as Envoi | null;
  } catch {
    return null;
  }
}

const erreurDomaine = (v: string) => {
  const d = M.normaliserDomaine(v ?? "");
  if (!d) return "Indiquez le domaine des adresses de l'université.";
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) ? null : "Le domaine s'écrit sans @, avec un point : ugb.edu.sn.";
};

function erreursEtablissement(b: Record<string, string>) {
  return {
    "u-nom": requis(b.nom, "Indiquez le nom de l'université."),
    "u-domaine": erreurDomaine(b.domaine),
    "u-effectif": requis(b.effectif, "Choisissez une fourchette, même approximative."),
    "u-ville": requis(b.ville, "Indiquez la ville du campus."),
  };
}

function erreursReferent(b: Record<string, string>) {
  return {
    "r-prenom": requis(b.prenom, "Indiquez votre prénom."),
    "r-nom": requis(b.nomRef, "Indiquez votre nom."),
    "r-fonction": requis(b.fonction, "Indiquez votre fonction à l'université."),
    "r-email": erreurEmail(b.email ?? ""),
    "r-mdp": erreurMotDePasse(b.mdp ?? ""),
  };
}

/* ------------------------------ Étape 1 ------------------------------ */

export function EtapeEtablissement() {
  const router = useRouter();
  const { b, maj } = useBrouillon(CLE);
  const g = useGarde(erreursEtablissement(b));
  return (
    <>
      <Progression etapes={ETAPES_UNIV} courante={0} note="Étape 1 sur 5 · environ 4 minutes en tout" />
      <div className="a-head">
        <h1>Votre établissement</h1>
        <p>Ces informations nous aident à proposer des intervenants proches de vous.</p>
      </div>
      <form
        className="a-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (g.valider()) router.push("/inscription/universite/referent");
        }}
      >
        <ChampA id="u-nom" libelle="Nom de l'université" valeur={b.nom ?? ""} onChange={(v) => maj("nom", v)} onBlur={() => g.quitter("u-nom")} erreur={g.visible("u-nom")} requis autoComplete="organization" aide="Le nom officiel, tel qu'il figure sur vos courriers." />
        <div className="a-row">
          <ChampA id="u-sigle" libelle="Sigle (facultatif)" valeur={b.sigle ?? ""} onChange={(v) => maj("sigle", v)} aide="Il apparaît dans les listes de la Fondation." />
          <ChampA
            id="u-domaine"
            libelle="Domaine de l'université"
            valeur={b.domaine ?? ""}
            onChange={(v) => maj("domaine", v)}
            onBlur={() => g.quitter("u-domaine")}
            erreur={g.visible("u-domaine")}
            requis
            placeholder="ugb.edu.sn"
            aide="Ce qui suit @ dans les adresses de l'université. Il sert à vérifier votre rôle."
          />
        </div>
        <div className="a-row">
          <ChampA id="u-service" libelle="UFR ou service (facultatif)" valeur={b.service ?? ""} onChange={(v) => maj("service", v)} />
          <ChampA id="u-effectif" libelle="Étudiants concernés" valeur={b.effectif ?? ""} onChange={(v) => { maj("effectif", v); g.quitter("u-effectif"); }} erreur={g.visible("u-effectif")} requis options={EFFECTIFS} />
        </div>
        <div className="a-row">
          <ChampA id="u-ville" libelle="Ville" valeur={b.ville ?? ""} onChange={(v) => maj("ville", v)} onBlur={() => g.quitter("u-ville")} erreur={g.visible("u-ville")} requis autoComplete="address-level2" />
          <ChampA id="u-adresse" libelle="Adresse du campus (facultatif)" valeur={b.adresse ?? ""} onChange={(v) => maj("adresse", v)} autoComplete="street-address" aide="Pour trouver les intervenants les plus proches." />
        </div>
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <div className="a-actions">
          <span />
          <button type="submit" className="a-btn a-btn--a">
            Continuer vers le référent
          </button>
        </div>
      </form>
    </>
  );
}

/* ------------------------------ Étape 2 ------------------------------ */

export function EtapeReferent() {
  const router = useRouter();
  const { b, maj } = useBrouillon(CLE);
  const g = useGarde(erreursReferent(b));
  const domaine = M.normaliserDomaine(b.domaine ?? "");
  const horsDomaine = !erreurEmail(b.email ?? "") && !!domaine && !M.emailAuDomaine(b.email ?? "", domaine);
  return (
    <>
      <Progression etapes={ETAPES_UNIV} courante={1} note="Étape 2 sur 5 · environ 4 minutes en tout" />
      <div className="a-head">
        <h1>Le référent de l&apos;université</h1>
        <p>C&apos;est avec cette personne que la Fondation échangera.</p>
      </div>
      <form
        className="a-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (g.valider()) router.push("/inscription/universite/justificatif");
        }}
      >
        <div className="a-row">
          <ChampA id="r-prenom" libelle="Prénom" valeur={b.prenom ?? ""} onChange={(v) => maj("prenom", v)} onBlur={() => g.quitter("r-prenom")} erreur={g.visible("r-prenom")} requis autoComplete="given-name" />
          <ChampA id="r-nom" libelle="Nom" valeur={b.nomRef ?? ""} onChange={(v) => maj("nomRef", v)} onBlur={() => g.quitter("r-nom")} erreur={g.visible("r-nom")} requis autoComplete="family-name" />
        </div>
        <ChampA id="r-fonction" libelle="Fonction" valeur={b.fonction ?? ""} onChange={(v) => maj("fonction", v)} onBlur={() => g.quitter("r-fonction")} erreur={g.visible("r-fonction")} requis autoComplete="organization-title" />
        <div className="a-row">
          <ChampA
            id="r-email"
            libelle="E-mail professionnel"
            type="email"
            valeur={b.email ?? ""}
            onChange={(v) => maj("email", v)}
            onBlur={() => g.quitter("r-email")}
            erreur={g.visible("r-email")}
            requis
            autoComplete="email"
            aide={domaine ? `Une adresse en @${domaine} accélère la validation.` : "Une adresse de l'université accélère la validation."}
          />
          <ChampA id="r-tel" libelle="Téléphone (facultatif)" type="tel" valeur={b.telephone ?? ""} onChange={(v) => maj("telephone", v)} autoComplete="tel" inputMode="tel" aide="Visible par la Fondation seulement." />
        </div>
        {horsDomaine ? (
          <p className="a-signal" role="status">
            <span>
              <b>Cette adresse n&apos;est pas au domaine {domaine}.</b>
              Vous pouvez continuer. La Fondation fera une vérification renforcée de votre rôle, en appelant le standard de l&apos;université.
            </span>
          </p>
        ) : null}
        <ChampA id="r-mdp" libelle="Mot de passe" type="password" valeur={b.mdp ?? ""} onChange={(v) => maj("mdp", v)} onBlur={() => g.quitter("r-mdp")} erreur={g.visible("r-mdp")} requis autoComplete="new-password" aide="10 caractères au moins." />
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <div className="a-actions">
          <RetourA href="/inscription/universite" />
          <button type="submit" className="a-btn a-btn--a">
            Continuer vers le justificatif
          </button>
        </div>
      </form>
    </>
  );
}

/* ------------------------------ Étape 3 ------------------------------ */

const taille = (o: number) => (o >= 1024 * 1024 ? `${(o / 1024 / 1024).toFixed(1).replace(".", ",")} Mo` : `${Math.max(1, Math.round(o / 1024))} Ko`);

export function EtapeJustificatif({ charte }: { charte: string[] }) {
  const router = useRouter();
  const m = useMonde();
  const decider = useDecider();
  const { b, maj } = useBrouillon(CLE);
  const [refus, setRefus] = useState<string | null>(null);
  const g = useGarde({
    "j-signataire": requis(b.signataire, "Dites-nous qui a signé la lettre."),
    "j-fichier": b.fichier ? null : "Déposez la lettre de désignation, en PDF.",
    "j-charte": b.charte === "true" ? null : "Acceptez la charte pour envoyer votre inscription.",
  });
  // Les étapes précédentes doivent être complètes : sinon on renvoie vers la bonne.
  const manque1 = Object.values(erreursEtablissement(b)).some(Boolean);
  const manque2 = Object.values({ ...erreursReferent({ ...b, mdp: "0123456789" }) }).some(Boolean);
  return (
    <>
      <Progression etapes={ETAPES_UNIV} courante={2} note="Étape 3 sur 5 · environ 4 minutes en tout" />
      <div className="a-head">
        <h1>Votre justificatif</h1>
        <p>Une lettre de désignation, signée par le recteur, le doyen ou le chef de service, qui vous nomme référent auprès de la Fondation.</p>
      </div>
      <form
        className="a-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!g.valider() || manque1 || manque2) return;
          const nom = b.nom.trim();
          const id = M.identifiantLibre(b.sigle?.trim() || nom, (x) => m.etablissements.some((y) => y.id === x));
          const horsDomaine = !M.emailAuDomaine(b.email, b.domaine);
          decider(
            {
              type: "inscrireUniversite",
              nom, sigle: b.sigle?.trim() ?? "", ville: b.ville.trim(), adresse: b.adresse?.trim() ?? "", service: b.service?.trim() ?? "",
              effectif: b.effectif, domaine: b.domaine,
              referent: { prenom: b.prenom.trim(), nom: b.nomRef.trim(), fonction: b.fonction.trim(), email: b.email.trim(), telephone: b.telephone?.trim() ?? "" },
              justificatif: { fichier: b.fichier, taille: b.taille ?? "", signataire: b.signataire },
              acteur: { nom: `${b.prenom.trim()} ${b.nomRef.trim()}`, espace: "etablissement" },
            },
            `Merci, votre inscription est arrivée à la Fondation. Elle vous répond sous 48 à 72 h.`,
          );
          try {
            sessionStorage.setItem(CLE_ENVOI, JSON.stringify({ id, prenom: b.prenom.trim(), universite: nom, horsDomaine } satisfies Envoi));
          } catch {}
          effacerBrouillon(CLE);
          router.push("/inscription/universite/validation");
        }}
      >
        {manque1 || manque2 ? (
          <p className="a-signal" role="status">
            <span>
              <b>Il manque des informations aux étapes précédentes.</b>
              {manque1 ? <Link href="/inscription/universite">Compléter l&apos;établissement</Link> : <Link href="/inscription/universite/referent">Compléter le référent</Link>}
            </span>
          </p>
        ) : null}
        <ChampA id="j-signataire" libelle="Signée par" valeur={b.signataire ?? ""} onChange={(v) => { maj("signataire", v); g.quitter("j-signataire"); }} erreur={g.visible("j-signataire")} requis options={SIGNATAIRES} />
        <div className="a-f">
          <div className="a-depot">
            <span>
              <b id="j-fichier-titre">Lettre de désignation</b>
              <br />
              <small id="j-fichier-aide">PDF signé, 10 Mo maximum</small>
            </span>
            <label className="a-btn" htmlFor="j-fichier">
              {b.fichier ? "Remplacer le fichier" : "Choisir un fichier PDF"}
              <input
                id="j-fichier"
                type="file"
                accept="application/pdf,.pdf"
                aria-describedby={`j-fichier-aide${g.visible("j-fichier") || refus ? " j-fichier-err" : ""}`}
                aria-invalid={g.visible("j-fichier") || refus ? true : undefined}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (!f) return;
                  const pdf = f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
                  if (!pdf) return setRefus("Ce fichier n'est pas un PDF. Enregistrez la lettre signée au format PDF, puis déposez-la.");
                  if (f.size > MAX_OCTETS) return setRefus("Ce fichier dépasse 10 Mo. Une version allégée suffit.");
                  setRefus(null);
                  maj("fichier", f.name);
                  maj("taille", taille(f.size));
                }}
              />
            </label>
          </div>
          {refus || g.visible("j-fichier") ? (
            <small id="j-fichier-err" className="a-err" role="alert">
              {refus ?? g.visible("j-fichier")}
            </small>
          ) : null}
        </div>
        {b.fichier ? (
          <div className="a-file">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 3H6v18h12V7zM14 3v4h4" />
            </svg>
            <b>{b.fichier}</b>
            <small style={{ color: "var(--ink2)" }}>{b.taille}</small>
            <button type="button" className="s-lien-bouton" style={{ fontWeight: 700 }} onClick={() => { maj("fichier", ""); maj("taille", ""); }}>
              Retirer le fichier
            </button>
          </div>
        ) : null}
        <div className="a-box">
          <b>La charte des universités partenaires</b>
          <ul>
            {charte.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <CaseA id="j-charte" coche={b.charte === "true"} onChange={(v) => maj("charte", String(v))} erreur={g.visible("j-charte")}>
          J&apos;accepte la charte des universités partenaires.
        </CaseA>
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <div className="a-actions">
          <RetourA href="/inscription/universite/referent" />
          <button type="submit" className="a-btn a-btn--a">
            Envoyer mon inscription
          </button>
        </div>
      </form>
    </>
  );
}

/* --------------------------- Étapes 4 et 5 --------------------------- */

function useEnvoi() {
  const [envoi, setEnvoi] = useState<Envoi | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- inscription relue après l'hydratation
    setEnvoi(lireEnvoi());
  }, []);
  return envoi;
}

export function TitreValidation() {
  const envoi = useEnvoi();
  return <h1>{envoi?.prenom ? `Merci, ${envoi.prenom}. Nous vérifions votre profil.` : "Merci. Nous vérifions votre profil."}</h1>;
}

export function SuiviValidation() {
  const envoi = useEnvoi();
  const m = useMonde();
  const e = envoi ? m.etablissements.find((x) => x.id === envoi.id) : undefined;
  const valide = e?.statutCompte === "valide";
  const recue = e ? `Aujourd'hui, ${heure(e.activeLe ?? e.inviteLe)}` : "Aujourd'hui";
  return (
    <>
      <ol className="a-tl">
        <li data-e="fait">
          <b>Inscription reçue</b>
          <small>{recue}</small>
        </li>
        <li data-e={valide ? "fait" : "cours"}>
          <b>Vérification par la Fondation</b>
          <small>Sous 48 à 72 h. La Fondation appelle le standard de l&apos;université pour confirmer votre rôle.</small>
        </li>
        <li data-e={valide ? "cours" : "avenir"}>
          <b>Compte activé</b>
          <small>Vous recevez un e-mail et accédez à votre espace.</small>
        </li>
      </ol>
      {envoi?.horsDomaine ? (
        <p className="a-signal">
          <span>
            <b>Votre adresse n&apos;est pas à celle de l&apos;université.</b>
            Ce n&apos;est pas un problème : la Fondation confirme votre rôle par téléphone, ce qui peut demander un jour de plus.
          </span>
        </p>
      ) : null}
    </>
  );
}

export function BienvenueUniv() {
  const envoi = useEnvoi();
  return <>{envoi?.prenom ? `Bienvenue, ${envoi.prenom}. Le premier fil est posé.` : "Bienvenue. Le premier fil est posé."}</>;
}
