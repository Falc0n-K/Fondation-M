// Types et format de date des récits, sans dépendance au monde de la démo :
// les composants du navigateur (filtre des récits) peuvent les importer sans embarquer les données.
export type Categorie = "Récit" | "Portrait" | "Annonce" | "Appel" | "Résultats" | "Coulisses";

export type Bloc = { type: "p"; texte: string } | { type: "h2"; texte: string } | { type: "citation"; texte: string };

export type Recit = {
  slug: string;
  categorie: Categorie;
  titre: string;
  /** Une ou deux phrases : chapeau de la page, description pour les moteurs et le partage. */
  chapo: string;
  /** Date de publication, AAAA-MM-JJ. */
  date: string;
  /** Photo signée Falcon (cadrage conservé). Sans photo, la carte affiche le motif tissé. */
  photo?: { src: string; alt: string; position: string };
  corps: Bloc[];
};

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
/** « 12 novembre 2026 » */
export function dateRecit(iso: string) {
  const [a, m, j] = iso.split("-").map(Number);
  return `${j === 1 ? "1er" : j} ${MOIS[m - 1]} ${a}`;
}
