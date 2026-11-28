import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /la-fondation
export const alt = "Nous tissons des destins, fil après fil.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "La Fondation",
    titre: "Nous tissons des destins, fil après fil.",
    texte: "Accompagner chaque jeune vers une voie qui lui ressemble.",
    fond: "terracotta",
  });
}
