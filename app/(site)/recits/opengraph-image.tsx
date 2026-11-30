import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /recits
export const alt = "Des rencontres qui comptent.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Récits et actualités",
    titre: "Des rencontres qui comptent.",
    texte: "Les histoires des jeunes et des tisseurs de destins.",
    fond: "indigo",
  });
}
