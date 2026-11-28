import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /questions
export const alt = "Questions fréquentes.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Aide",
    titre: "Questions fréquentes.",
    texte: "Tout ce qu'il faut savoir pour rejoindre le programme.",
    fond: "terracotta",
  });
}
