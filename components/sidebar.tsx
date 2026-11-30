"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Icon } from "./icons";
import { Pastille, Visage } from "./demo";
import { hrefActif, menus, pagesCompte } from "@/lib/navigation";
import { useRole } from "@/lib/demo/role";
import { useMonde } from "@/lib/demo/etat";
import { ETABS_DEMO, useEtablissement } from "@/lib/demo/etablissement";
import { nomComplet, initiales } from "@/lib/moteur";
import { ROLES, peutVoir } from "@/lib/roles";
import type { RoleFondation } from "@/lib/demo/monde";
import type { Espace, LienMenu, Utilisateur } from "@/lib/types";
import { Logo } from "@/components/logo";

type Props = { espace: Espace; utilisateur: Utilisateur; beta: boolean };

/** Liens du menu d'un espace, filtrés par rôle (Fondation) et par drapeau bêta. */
export function useLiens(espace: Espace, beta: boolean): LienMenu[] {
  const { role } = useRole();
  const { scolaire } = useEtablissement();
  return menus[espace].filter(
    (l) =>
      (!l.beta || beta) &&
      (espace !== "fondation" || !l.entree || peutVoir(role, l.entree)) &&
      (!l.pour || (l.pour === "scolaire") === scolaire),
  );
}

/** Personne affichée : dans l'espace Fondation, la personne de l'équipe qui porte le rôle choisi. */
export function usePersonne(espace: Espace, utilisateur: Utilisateur) {
  const { role } = useRole();
  const m = useMonde();
  const courant = useEtablissement();
  if (espace === "etablissement")
    return { nom: `${courant.referent.prenom} ${courant.referent.nom}`, fonction: courant.etab.nom, initiales: `${courant.referent.prenom[0]}${courant.referent.nom[0]}`, photo: undefined, prenom: courant.referent.prenom };
  if (espace !== "fondation") return { nom: `${utilisateur.prenom} ${utilisateur.nom}`, fonction: utilisateur.fonction, initiales: utilisateur.initiales, photo: utilisateur.photo, prenom: utilisateur.prenom };
  const p = m.equipe.find((x) => x.role === role) ?? m.equipe[0];
  return { nom: nomComplet(p), fonction: ROLES.find((r) => r.code === role)?.nom ?? "", initiales: initiales(p), photo: undefined, prenom: p.prenom };
}

export function Sidebar({ espace, utilisateur, beta }: Props) {
  const chemin = usePathname();
  const accueil = `/${espace}`;
  const liens = useLiens(espace, beta);
  const actif = hrefActif(liens, chemin, accueil);
  const personne = usePersonne(espace, utilisateur);
  const { role, choisir } = useRole();
  const courant = useEtablissement();
  const m = useMonde();
  const idRole = useId();
  const compte = pagesCompte[espace];
  // Fondation : les paramètres personnels vivent dans Réglages, sur le même écran que ceux de la plateforme.
  const parametresDansMenu = !!compte && liens.some((l) => l.actifSur?.includes(compte.parametres));
  // Tablette (768 à 1100 px) : le menu est un rail d'icônes, déplié au survol, au clavier ou par le bouton.
  const [deplie, setDeplie] = useState(false);
  const survol = (v: boolean) => {
    if (window.matchMedia("(hover: hover)").matches) setDeplie(v);
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect -- le rail se replie quand on change de page
  useEffect(() => setDeplie(false), [chemin]);

  return (
    <nav
      className={`m-side${deplie ? " m-side--deplie" : ""}`}
      aria-label="Menu principal"
      onMouseEnter={() => survol(true)}
      onMouseLeave={() => survol(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setDeplie(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDeplie(false);
      }}
    >
      <button
        type="button"
        className="m-side-bascule"
        aria-expanded={deplie}
        aria-label={deplie ? "Réduire le menu" : "Afficher le menu complet"}
        onClick={() => setDeplie((v) => !v)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {deplie ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <Link href={accueil} className="m-logo">
          <Logo hauteur={20} />
        </Link>
      <div className="m-user">
        <Visage photo={personne.photo} texte={personne.initiales} nom={personne.nom} decoratif />
        <div>
          <b>{personne.nom}</b>
          {espace === "fondation" ? (
            <label className="m-role" htmlFor={idRole}>
              <span className="m-vh">Rôle de démonstration</span>
              <select id={idRole} value={role} onChange={(e) => choisir(e.target.value as RoleFondation)}>
                {ROLES.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.nom}
                  </option>
                ))}
              </select>
            </label>
          ) : espace === "etablissement" ? (
            <label className="m-role" htmlFor={idRole}>
              <span className="m-vh">Établissement de démonstration</span>
              <select id={idRole} value={courant.id} onChange={(e) => courant.choisir(e.target.value)}>
                {ETABS_DEMO.map((id) => (
                  <option key={id} value={id}>
                    {m.etablissements.find((x) => x.id === id)?.nom ?? id}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <span>{personne.fonction}</span>
          )}
        </div>
      </div>
      <div className="m-nav">
        {liens.map((lien) => (
          <Link key={lien.href} href={lien.href} aria-current={actif === lien.href ? "page" : undefined}>
            <Icon name={lien.icone} />
            {lien.libelle}
            {lien.beta ? <small className="m-beta">bêta</small> : null}
            <Pastille compteur={lien.compteur} />
          </Link>
        ))}
      </div>
      <div className="m-bas">
        {compte ? (
          <>
            <Link href={compte.aide} aria-current={chemin === compte.aide ? "page" : undefined}>
              <Icon name="aide" />
              Aide
            </Link>
            {parametresDansMenu ? null : (
              <Link href={compte.parametres} aria-current={chemin === compte.parametres ? "page" : undefined}>
                <Icon name="parametres" />
                Paramètres
              </Link>
            )}
          </>
        ) : null}
        <Link href="/connexion">
          <Icon name="sortie" />
          Se déconnecter
        </Link>
      </div>
    </nav>
  );
}
