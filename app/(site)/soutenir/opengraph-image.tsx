import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /soutenir
export const alt = "Offrez un fil de plus à un destin.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Soutenir la Fondation",
    titre: "Offrez un fil de plus à un destin.",
    texte: "Chaque session financée, c'est une salle entière de jeunes qui repartent plus confiants.",
    fond: "indigo",
  });
}
