"use client";

// Filtres harmonisés de la plateforme : une seule barre (recherche, menus déroulants, export à droite)
// et des en-têtes de tableau triables et filtrables. Tout se lit et s'écrit dans l'URL (useFiltresUrl),
// pour qu'un lien partagé ouvre exactement la même vue.
import { useState } from "react";
import { Icon } from "@/components/icons";
import { useFiltresUrl } from "@/lib/useFiltresUrl";

export type Option = { valeur: string; libelle: string; n?: number };

const libelleOption = (o: Option) => (o.n === undefined ? o.libelle : `${o.libelle} (${o.n})`);

/** Barre de filtres : recherche et menus à gauche, actions (export) à droite. */
export function BarreFiltres({ children, actions }: { children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="m-toolbar barre-filtres">
      <div className="barre-filtres-champs">{children}</div>
      {actions ? <div className="barre-filtres-actions">{actions}</div> : null}
    </div>
  );
}

/** Recherche écrite dans l'URL au fil de la frappe (paramètre q). */
export function Recherche({ id, libelle, placeholder, cle = "q" }: { id: string; libelle: string; placeholder: string; cle?: string }) {
  const { lire, ecrire } = useFiltresUrl();
  const url = lire(cle);
  const [saisie, setSaisie] = useState(url);
  // La recherche suit l'URL quand elle change ailleurs (« Effacer les filtres », lien partagé).
  const [vue, setVue] = useState(url);
  if (url !== vue) {
    setVue(url);
    if (url !== saisie.trim()) setSaisie(url);
  }
  return (
    <form
      className="m-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        ecrire({ [cle]: saisie.trim() || null });
      }}
    >
      <Icon name="recherche" size={16} />
      <label htmlFor={id} className="m-vh">
        {libelle}
      </label>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={saisie}
        onChange={(e) => {
          setSaisie(e.target.value);
          ecrire({ [cle]: e.target.value.trim() || null });
        }}
      />
    </form>
  );
}

/**
 * Menu déroulant de filtre, en pilule. `defaut` est la valeur affichée quand le paramètre est absent de l'URL.
 * `mobile` : affiché seulement sous 768 px, quand le même filtre est déjà dans l'en-tête du tableau.
 */
export function Choix({
  cle,
  libelle,
  options,
  defaut = "",
  mobile = false,
}: {
  cle: string;
  libelle: string;
  options: Option[];
  defaut?: string;
  mobile?: boolean;
}) {
  const { lire, ecrire } = useFiltresUrl();
  const valeur = lire(cle, defaut);
  const actif = valeur !== defaut;
  return (
    <label className={`choix-filtre${actif ? " choix-filtre--actif" : ""}${mobile ? " seulement-mobile" : ""}`}>
      <span>{libelle}</span>
      <select value={valeur} onChange={(e) => ecrire({ [cle]: e.target.value === defaut ? null : e.target.value })}>
        {options.map((o) => (
          <option key={o.valeur} value={o.valeur}>
            {libelleOption(o)}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Bouton « Effacer les filtres », visible seulement quand un filtre est posé. */
export function EffacerFiltres({ cles }: { cles: string[] }) {
  const { lire, ecrire } = useFiltresUrl();
  if (!cles.some((c) => lire(c))) return null;
  return (
    <button type="button" className="lien-btn" onClick={() => ecrire(Object.fromEntries(cles.map((c) => [c, null])))}>
      Effacer les filtres
    </button>
  );
}

/** Tri courant lu dans l'URL : ?tri=date (croissant) ou ?tri=-date (décroissant). */
export function useTri() {
  const { lire, ecrire } = useFiltresUrl();
  const brut = lire("tri");
  const cle = brut.replace(/^-/, "");
  const sens: "asc" | "desc" | null = brut ? (brut.startsWith("-") ? "desc" : "asc") : null;
  /** Croissant, puis décroissant, puis retour à l'ordre par défaut. */
  const basculer = (c: string) => ecrire({ tri: cle !== c ? c : sens === "asc" ? `-${c}` : null });
  return { cle, sens, basculer };
}

/** Trie une liste selon le tri de l'URL ; sans tri, l'ordre d'origine est gardé. */
export function trier<T>(liste: T[], tri: { cle: string; sens: "asc" | "desc" | null }, valeurs: Record<string, (x: T) => string | number>) {
  const v = valeurs[tri.cle];
  if (!v || !tri.sens) return liste;
  const s = tri.sens === "asc" ? 1 : -1;
  return [...liste].sort((a, b) => {
    const x = v(a);
    const y = v(b);
    return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "fr", { sensitivity: "base" })) * s;
  });
}

/**
 * En-tête de colonne : un clic trie la colonne, et un menu optionnel la filtre.
 * Le menu écrit le même paramètre d'URL que le filtre de la barre (affiché, lui, sous 768 px).
 */
export function EnTete({
  cle,
  children,
  filtre,
}: {
  cle?: string;
  children: React.ReactNode;
  filtre?: { cle: string; libelle: string; options: Option[]; defaut?: string };
}) {
  const tri = useTri();
  const { lire, ecrire } = useFiltresUrl();
  const actif = cle && tri.cle === cle ? tri.sens : null;
  return (
    <th scope="col" aria-sort={actif === "asc" ? "ascending" : actif === "desc" ? "descending" : undefined}>
      {cle ? (
        <button type="button" className="th-tri" data-sens={actif ?? undefined} onClick={() => tri.basculer(cle)}>
          {children}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M6 15l6-6 6 6" />
          </svg>
          <span className="m-vh">{actif === "asc" ? ", trié par ordre croissant" : actif === "desc" ? ", trié par ordre décroissant" : ", trier"}</span>
        </button>
      ) : (
        children
      )}
      {filtre ? (
        <select
          className="th-filtre"
          aria-label={filtre.libelle}
          value={lire(filtre.cle, filtre.defaut ?? "")}
          onChange={(e) => ecrire({ [filtre.cle]: e.target.value === (filtre.defaut ?? "") ? null : e.target.value })}
        >
          {filtre.options.map((o) => (
            <option key={o.valeur} value={o.valeur}>
              {libelleOption(o)}
            </option>
          ))}
        </select>
      ) : null}
    </th>
  );
}
