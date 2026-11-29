"use client";

// Sous 768 px : barre de navigation en bas (4 entrées) et tiroir « Plus » pour le reste.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { Dialogue, Pastille } from "./demo";
import { useLiens, usePersonne } from "./sidebar";
import { hrefActif, pagesCompte } from "@/lib/navigation";
import { useRole } from "@/lib/demo/role";
import { ROLES } from "@/lib/roles";
import type { RoleFondation } from "@/lib/demo/monde";
import type { Espace, Utilisateur } from "@/lib/types";

export function BarreBas({ espace, utilisateur, beta }: { espace: Espace; utilisateur: Utilisateur; beta: boolean }) {
  const chemin = usePathname();
  const liens = useLiens(espace, beta);
  const personne = usePersonne(espace, utilisateur);
  const { role, choisir } = useRole();
  const [plus, setPlus] = useState(false);
  const actif = hrefActif(liens, chemin, `/${espace}`);
  const compte = pagesCompte[espace];
  const surCompte = !!compte && (chemin === compte.aide || chemin === compte.parametres);
  const principaux = liens.filter((l) => l.mobile).slice(0, 4);
  const autres = liens.filter((l) => !principaux.includes(l));

  // eslint-disable-next-line react-hooks/set-state-in-effect -- le tiroir se ferme quand on change de page
  useEffect(() => setPlus(false), [chemin]);

  return (
    <>
      <nav className="m-barre-bas" aria-label="Menu principal, mobile">
        {principaux.map((l) => (
          <Link key={l.href} href={l.href} aria-current={actif === l.href ? "page" : undefined}>
            <span className="m-barre-ico">
              <Icon name={l.icone} size={22} />
              <Pastille compteur={l.compteur} />
            </span>
            {(() => { const c = l.libelle.replace(/^Mes |^Mon /, ""); return c.charAt(0).toUpperCase() + c.slice(1); })()}
          </Link>
        ))}
        <button type="button" onClick={() => setPlus(true)} aria-haspopup="dialog" aria-current={surCompte || autres.some((l) => l.href === actif) ? "page" : undefined}>
          <span className="m-barre-ico">
            <Icon name="plusMenu" size={22} />
          </span>
          Plus
        </button>
      </nav>
      <Dialogue ouvert={plus} titre={personne.nom} onFermer={() => setPlus(false)}>
        {espace === "fondation" ? (
          <div className="m-champ">
            <label htmlFor="role-mobile">Rôle de démonstration</label>
            <select id="role-mobile" className="m-in" value={role} onChange={(e) => choisir(e.target.value as RoleFondation)}>
              {ROLES.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.nom}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="m-note">{personne.fonction}</p>
        )}
        <div className="m-tiroir">
          {autres.map((l) => (
            <Link key={l.href} href={l.href} aria-current={actif === l.href ? "page" : undefined}>
              <Icon name={l.icone} />
              {l.libelle}
              <Pastille compteur={l.compteur} />
            </Link>
          ))}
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
      </Dialogue>
    </>
  );
}
