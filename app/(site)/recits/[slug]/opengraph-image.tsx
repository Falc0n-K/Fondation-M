import { carteOg, tailleOg } from "@/lib/og-image";
import { recit, recits } from "@/lib/site/recits";

// Image de partage de chaque récit : carte aux couleurs Astre, titre et catégorie du récit.
export const size = tailleOg;
export const contentType = "image/png";
export const alt = "Récit de la Fondation M";
export const generateStaticParams = () => recits().map((r) => ({ slug: r.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const r = recit((await params).slug);
  return carteOg({
    surtitre: r?.categorie ?? "Récit",
    titre: r?.titre ?? "Récits et actualités",
    texte: "Les tisseurs de destins",
    fond: r?.categorie === "Résultats" || r?.categorie === "Coulisses" ? "indigo" : "terracotta",
  });
}
