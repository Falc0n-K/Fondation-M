import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /devenir-tisseur
export const alt = "Quelqu'un vous a ouvert une porte. À votre tour.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Devenir tisseur de destins",
    titre: "Quelqu'un vous a ouvert une porte. À votre tour.",
    texte: "Une heure de votre parcours peut éclairer des années de vie d'un jeune.",
    fond: "terracotta",
  });
}
