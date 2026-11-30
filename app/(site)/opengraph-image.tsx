import { carteOg, tailleOg } from "@/lib/og-image";

// Image de partage de l'accueil, reprise par les pages qui n'ont pas la leur.
export const alt = "Fondation M, les tisseurs de destins";
export const size = tailleOg;
export const contentType = "image/png";

export default function Image() {
  return carteOg({
    surtitre: "Les tisseurs de destins",
    titre: "Aucun destin ne se tisse seul.",
    texte: "Des professionnels engagés rencontrent des jeunes pour les aider à choisir leur voie.",
  });
}
