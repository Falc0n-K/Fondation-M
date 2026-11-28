import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /contact
export const alt = "Parlons de votre projet.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Contact",
    titre: "Parlons de votre projet.",
    texte: "Il y a toujours quelqu'un pour vous répondre, sous 48 à 72 h.",
    fond: "terracotta",
  });
}
