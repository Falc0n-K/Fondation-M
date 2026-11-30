"use client";

// Filtre des récits par catégorie : le choix est gardé dans l'adresse (?categorie=portraits),
// on peut donc partager une liste filtrée et revenir en arrière.
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CarteRecit } from "./carte-recit";
import type { Categorie, Recit } from "@/lib/site/recit-type";

const FILTRES: { cle: string; libelle: string; cats: Categorie[] }[] = [
  { cle: "", libelle: "Tous", cats: [] },
  { cle: "recits", libelle: "Récits", cats: ["Récit"] },
  { cle: "portraits", libelle: "Portraits", cats: ["Portrait"] },
  { cle: "annonces", libelle: "Annonces", cats: ["Annonce", "Appel"] },
  { cle: "resultats", libelle: "Résultats", cats: ["Résultats", "Coulisses"] },
];

export function ListeRecits({ recits }: { recits: Recit[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const chemin = usePathname();
  const actif = FILTRES.find((f) => f.cle === (params.get("categorie") ?? "")) ?? FILTRES[0];
  const liste = recits.filter((r) => !actif.cats.length || actif.cats.includes(r.categorie));
  return (
    <>
      <div className="s-btns s-filtres" role="group" aria-label="Filtrer les récits" data-gere>
        {FILTRES.map((f) => (
          <button
            key={f.cle}
            type="button"
            className="s-chip s-chip--d"
            aria-pressed={f === actif}
            onClick={() => router.replace(f.cle ? `${chemin}?categorie=${f.cle}` : chemin, { scroll: false })}
          >
            {f.libelle}
          </button>
        ))}
      </div>
      <p className="m-vh" role="status">
        {liste.length} récit{liste.length > 1 ? "s" : ""} affiché{liste.length > 1 ? "s" : ""}
      </p>
      {liste.length ? (
        <div className="s-grid3">
          {liste.map((r) => (
            <CarteRecit key={r.slug} r={r} niveau="h2" />
          ))}
        </div>
      ) : (
        <p className="s-p s-vide">Pas encore de récit dans cette catégorie. Les prochains arrivent bientôt.</p>
      )}
    </>
  );
}
