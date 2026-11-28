"use client";

// Filtre des récits par catégorie, partagé entre les deux grilles de la page.
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Photo, TAILLES } from "@/components/photo";

const FILTRES = [
  { libelle: "Tous", cats: [] as string[] },
  { libelle: "Récits", cats: ["Récit"] },
  { libelle: "Portraits", cats: ["Portrait"] },
  { libelle: "Annonces", cats: ["Annonce", "Appel"] },
  { libelle: "Résultats", cats: ["Résultats", "Coulisses"] },
];

let courant = "Tous";
const abonnes = new Set<() => void>();
const choisir = (f: string) => {
  courant = f;
  abonnes.forEach((a) => a());
};
const useFiltre = () =>
  useSyncExternalStore(
    (cb) => {
      abonnes.add(cb);
      return () => abonnes.delete(cb);
    },
    () => courant,
    () => "Tous",
  );

export function FiltreRecits() {
  const f = useFiltre();
  return (
    <div className="s-btns" role="group" aria-label="Filtrer les récits" data-gere>
      {FILTRES.map((x) => (
        <button key={x.libelle} type="button" className="s-chip" aria-pressed={f === x.libelle} onClick={() => choisir(x.libelle)}>
          {x.libelle}
        </button>
      ))}
    </div>
  );
}

type Recit = { cat: string; lien: string; date: string; alt: string; photo?: string; styleImg?: React.CSSProperties; lab?: string };

export function ListeRecits({ photos, sansPhoto }: { groupe: string; photos?: readonly Recit[]; sansPhoto?: readonly Recit[] }) {
  const f = useFiltre();
  const cats = FILTRES.find((x) => x.libelle === f)?.cats ?? [];
  const garde = (r: Recit) => !cats.length || cats.includes(r.cat);
  const liste = [...(photos ?? []), ...(sansPhoto ?? [])].filter(garde);
  if (!liste.length)
    return <p className="s-p" style={{ textAlign: "center" }}>Pas encore de récit dans cette catégorie. Les prochains arrivent bientôt.</p>;
  return (
    <div className="s-grid3">
      {liste.map((x) => (
        <article key={x.lien} className="s-news">
          {x.photo ? (
            <Photo src={x.photo} alt={x.alt} style={x.styleImg} sizes={TAILLES.carte} />
          ) : (
            <label className="ph" style={{ height: 220, borderRadius: 0 }}>
              <span className="m-vh">Ajouter une photo : {x.alt}</span>
              <img alt="" />
              <span className="ph-lab">
                {x.lab}
                <br />
                <small>Cliquer pour ajouter votre photo</small>
              </span>
              <input type="file" accept="image/*" style={{ display: "none" }} />
            </label>
          )}
          <div>
            <span className="s-cat">{x.cat}</span>
            <h3 className="s-h3">
              <Link href="/recits/article">{x.lien}</Link>
            </h3>
            <span className="s-date">{x.date}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
