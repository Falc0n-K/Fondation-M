"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Etoile, Icon } from "./icons";
import type { LienMenu, Utilisateur } from "@/lib/types";

type Props = {
  accueil: string;
  liens: LienMenu[];
  utilisateur: Utilisateur;
};

export function Sidebar({ accueil, liens, utilisateur }: Props) {
  const chemin = usePathname();
  const estActif = (href: string) =>
    href === accueil ? chemin === href : chemin === href || chemin.startsWith(href + "/");

  return (
    <nav className="m-side" aria-label="Menu principal">
      <Link href={accueil} className="m-logo">
        <Etoile />
        Fondation M
      </Link>
      <div className="m-user">
        {utilisateur.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="m-av m-av--i" src={utilisateur.photo} alt={`${utilisateur.prenom} ${utilisateur.nom}`} />
        ) : (
          <span className="m-av m-av--i">{utilisateur.initiales}</span>
        )}
        <div>
          <b>
            {utilisateur.prenom} {utilisateur.nom}
          </b>
          <span>{utilisateur.fonction}</span>
        </div>
      </div>
      <div className="m-nav">
        {liens.map((lien) => (
          <Link key={lien.href} href={lien.href} aria-current={estActif(lien.href) ? "page" : undefined}>
            <Icon name={lien.icone} />
            {lien.libelle}
            {lien.pastille ? <i>{lien.pastille}</i> : null}
          </Link>
        ))}
      </div>
      <div className="m-bas">
        <Link href={`${accueil}/aide`}>
          <Icon name="aide" />
          Aide
        </Link>
        <Link href={`${accueil}/parametres`}>
          <Icon name="parametres" />
          Paramètres
        </Link>
        <Link href="/connexion">
          <Icon name="sortie" />
          Se déconnecter
        </Link>
      </div>
    </nav>
  );
}
