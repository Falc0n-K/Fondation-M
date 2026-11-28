import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de la page /universites
export const alt = "Ouvrez vos amphis à des parcours réels.";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Pour les universités",
    titre: "Ouvrez vos amphis à des parcours réels.",
    texte: "Des professionnels validés par la Fondation, de la demande au bilan.",
    fond: "indigo",
  });
}
