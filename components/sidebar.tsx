"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId } from "react";
import { Etoile, Icon } from "./icons";
import { Pastille, Visage } from "./demo";
import { hrefActif, menus, pagesCompte } from "@/lib/navigation";
import { useRole } from "@/lib/demo/role";
import { useMonde } from "@/lib/demo/etat";
import { nomComplet, initiales } from "@/lib/moteur";
import { ROLES, peutVoir } from "@/lib/roles";
import type { RoleFondation } from "@/lib/demo/monde";
import type { Espace, LienMenu, Utilisateur } from "@/lib/types";

type Props = { espace: Espace; utilisateur: Utilisateur; beta: boolean };

/** Liens du menu d'un espace, filtrés par rôle (Fondation) et par drapeau bêta. */
export function useLiens(espace: Espace, beta: boolean): LienMenu[] {
  const { role } = useRole();
  return menus[espace].filter(
    (l) => (!l.beta || beta) && (espace !== "fondation" || !l.entree || peutVoir(role, l.entree)),
  );
}

/** Personne affichée : dans l'espace Fondation, la personne de l'équipe qui porte le rôle choisi. */
export function usePersonne(espace: Espace, utilisateur: Utilisateur) {
  const { role } = useRole();
  const m = useMonde();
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
  const idRole = useId();
  const compte = pagesCompte[espace];

  return (
    <nav className="m-side" aria-label="Menu principal">
      <Link href={accueil} className="m-logo">
        <Etoile />
        Fondation M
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
            <Link href={compte.parametres} aria-current={chemin === compte.parametres ? "page" : undefined}>
              <Icon name="parametres" />
              Paramètres
            </Link>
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
