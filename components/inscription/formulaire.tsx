"use client";

// Briques des parcours d'inscription et d'activation (écrans « a-* ») : brouillon gardé entre
// les étapes (sessionStorage, jamais les mots de passe), champ avec libellé relié et message
// d'erreur, barre de progression. Même principe que la candidature de tisseur.
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export type Brouillon = Record<string, string>;

export function lireBrouillon(cle: string): Brouillon {
  try {
    return JSON.parse(sessionStorage.getItem(cle) ?? "{}") as Brouillon;
  } catch {
    return {};
  }
}

export function ecrireBrouillon(cle: string, b: Brouillon) {
  try {
    sessionStorage.setItem(cle, JSON.stringify(b));
  } catch {}
}

export function effacerBrouillon(cle: string) {
  try {
    sessionStorage.removeItem(cle);
  } catch {}
}

/** Brouillon d'un parcours : lu après l'hydratation, écrit à chaque saisie. Les clés « mdp* » ne sont jamais gardées. */
export function useBrouillon(cle: string) {
  const [b, setB] = useState<Brouillon>({});
  const [pret, setPret] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- brouillon relu après l'hydratation
    setB(lireBrouillon(cle));
    setPret(true);
  }, [cle]);
  const maj = useCallback(
    (k: string, v: string) =>
      setB((x) => {
        const n = { ...x, [k]: v };
        const aGarder = Object.fromEntries(Object.entries(n).filter(([c]) => !c.startsWith("mdp")));
        ecrireBrouillon(cle, aGarder);
        return n;
      }),
    [cle],
  );
  return { b, maj, pret };
}

/**
 * Garde des champs obligatoires : les erreurs s'affichent après une tentative ou quand on quitte
 * le champ, et disparaissent dès que la saisie est correcte.
 */
export function useGarde(erreurs: Record<string, string | null>) {
  const [vus, setVus] = useState<Record<string, boolean>>({});
  const [tente, setTente] = useState(false);
  const visible = (k: string) => (tente || vus[k] ? erreurs[k] ?? null : null);
  const quitter = (k: string) => setVus((x) => ({ ...x, [k]: true }));
  const valider = () => {
    setTente(true);
    const premier = Object.keys(erreurs).find((k) => erreurs[k]);
    if (premier) document.getElementById(premier)?.focus();
    return !premier;
  };
  const reste = Object.values(erreurs).filter(Boolean).length;
  return { visible, quitter, valider, tente, reste };
}

type ChampProps = {
  id: string;
  libelle: string;
  valeur: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  type?: string;
  aide?: React.ReactNode;
  erreur?: string | null;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  lecture?: boolean;
  multiligne?: boolean;
  options?: string[];
  requis?: boolean;
};

/** Champ d'un écran « a-* » : libellé relié, aide et erreur annoncées. */
export function ChampA({ id, libelle, valeur, onChange, onBlur, type = "text", aide, erreur, autoComplete, inputMode, placeholder, lecture, multiligne, options, requis }: ChampProps) {
  const idAide = `${id}-aide`;
  const idErr = `${id}-err`;
  const decrit = [aide ? idAide : null, erreur ? idErr : null].filter(Boolean).join(" ") || undefined;
  const commun = {
    id,
    className: "a-in",
    value: valeur,
    onBlur,
    "aria-invalid": erreur ? true : undefined,
    "aria-describedby": decrit,
    "aria-required": requis || undefined,
    readOnly: lecture,
  };
  return (
    <div className="a-f">
      <label htmlFor={id}>{libelle}</label>
      {options ? (
        <select {...commun} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choisir</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : multiligne ? (
        <textarea {...commun} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      ) : (
        <input {...commun} type={type} autoComplete={autoComplete} inputMode={inputMode} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
      {aide ? <small id={idAide}>{aide}</small> : null}
      {erreur ? (
        <small id={idErr} className="a-err">
          {erreur}
        </small>
      ) : null}
    </div>
  );
}

/** Case à cocher d'un écran « a-* », avec erreur reliée. */
export function CaseA({ id, coche, onChange, children, erreur }: { id: string; coche: boolean; onChange: (v: boolean) => void; children: React.ReactNode; erreur?: string | null }) {
  return (
    <div className="a-f">
      <label className="a-check" htmlFor={id}>
        <input id={id} type="checkbox" checked={coche} onChange={(e) => onChange(e.target.checked)} aria-invalid={erreur ? true : undefined} aria-describedby={erreur ? `${id}-err` : undefined} />
        <span>{children}</span>
      </label>
      {erreur ? (
        <small id={`${id}-err`} className="a-err">
          {erreur}
        </small>
      ) : null}
    </div>
  );
}

/** Barre de progression d'un parcours : étapes faites, en cours, à venir. */
export function Progression({ etapes, courante, note }: { etapes: string[]; courante: number; note: string }) {
  return (
    <div className="a-prog" aria-label="Progression">
      <ol>
        {etapes.map((x, i) => (
          <li key={x} data-e={i < courante ? "fait" : i === courante ? "cours" : "avenir"} aria-current={i === courante ? "step" : undefined}>
            {x}
          </li>
        ))}
      </ol>
      <p>{note}</p>
    </div>
  );
}

/** Résumé des erreurs au-dessus du bouton, annoncé aux lecteurs d'écran. */
export function ResumeErreurs({ visible, reste }: { visible: boolean; reste: number }) {
  if (!visible || !reste) return null;
  return (
    <p role="alert" className="a-err a-err--resume">
      {reste === 1 ? "Un champ demande encore votre attention." : `${reste} champs demandent encore votre attention.`} Quelques mots suffisent.
    </p>
  );
}

/** Lien retour d'une étape */
export function RetourA({ href }: { href: string }) {
  return (
    <Link href={href} className="a-btn a-btn--t">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      Retour
    </Link>
  );
}

/** Mot de passe : 10 caractères au moins (règle des maquettes). */
export const erreurMotDePasse = (v: string) => (v.length >= 10 ? null : v ? "10 caractères au moins, pour protéger votre compte." : "Choisissez un mot de passe.");
export const erreurEmail = (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : v.trim() ? "Cette adresse semble incomplète." : "Indiquez votre adresse e-mail.");
export const requis = (v: string | undefined, message: string) => (v?.trim() ? null : message);
