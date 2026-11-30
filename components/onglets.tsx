"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pastille } from "./demo";
import { hrefActif, onglets } from "@/lib/navigation";
import { useRole } from "@/lib/demo/role";
import { DROITS } from "@/lib/roles";

/** Onglets d'une entrée regroupée du menu Fondation (Demandes, Réseau, Impact, Réglages). */
export function Onglets({ groupe }: { groupe: keyof typeof onglets }) {
  const chemin = usePathname();
  const { role } = useRole();
  const { entree, liste } = onglets[groupe];
  const niveau = DROITS[role][entree];
  const visibles = liste.filter((o) => niveau !== "evaluations" || o.niveauMin === "evaluations");
  const actif = hrefActif(visibles, chemin, "");
  return (
    <nav className="m-onglets" aria-label="Sections">
      {visibles.map((o) => (
        <Link key={o.href} href={o.href} aria-current={actif === o.href ? "page" : undefined}>
          {o.libelle}
          <Pastille compteur={o.compteur} />
        </Link>
      ))}
    </nav>
  );
}

/** Bandeau affiché quand le rôle n'a que la lecture sur cette section. */
export function BandeauLecture({ entree }: { entree: keyof (typeof DROITS)["fondation_admin"] }) {
  const { role } = useRole();
  const n = DROITS[role][entree];
  if (n === "complet") return null;
  if (n === null)
    return (
      <div className="m-card" role="note">
        <b>Cette section ne fait pas partie de votre rôle.</b>
        <p className="m-note">Changez de rôle sous votre nom pour la consulter, ou demandez l&apos;accès à la direction.</p>
      </div>
    );
  return (
    <p className="m-delai" role="note" style={{ alignSelf: "flex-start" }}>
      Vous consultez cette section en lecture : les décisions reviennent à la coordination ou à la direction.
    </p>
  );
}

/** Affiche son contenu seulement si le rôle choisi a accès à cette section (en lecture ou complet). */
export function SiDroit({ entree, children }: { entree: keyof (typeof DROITS)["fondation_admin"]; children: React.ReactNode }) {
  const { role } = useRole();
  return DROITS[role][entree] === null ? null : <>{children}</>;
}
