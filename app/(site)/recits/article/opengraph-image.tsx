import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /recits/article
export const alt = "Au bord de la mer, une classe pas comme les autres";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Récit",
    titre: "Au bord de la mer, une classe pas comme les autres",
    texte: "Ce matin-là, la salle de classe n'avait pas de murs.",
    fond: "terracotta",
  });
}
