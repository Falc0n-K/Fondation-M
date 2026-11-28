import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /mentions-legales
export const alt = "Mentions légales, confidentialité et cookies";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Informations légales",
    titre: "Mentions légales, confidentialité et cookies",
    texte: "Le strict nécessaire, et vos droits.",
    fond: "indigo",
  });
}
