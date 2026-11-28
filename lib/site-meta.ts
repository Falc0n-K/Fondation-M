import type { Metadata } from "next";

// Titres, descriptions et partage (Open Graph) des pages du site public.
// Le titre s'affiche « Titre · Fondation M » grâce au modèle du layout racine.
// L'image de partage vient du fichier opengraph-image.tsx de chaque page.
type Page = { titre: string; description: string; chemin: string; indexer?: boolean; titreAbsolu?: boolean };

export function metaSite({ titre, description, chemin, indexer = true, titreAbsolu = false }: Page): Metadata {
  const titrePartage = titreAbsolu ? titre : `${titre} · Fondation M`;
  return {
    title: titreAbsolu ? { absolute: titre } : titre,
    description,
    alternates: { canonical: chemin },
    robots: indexer ? undefined : { index: false, follow: true },
    openGraph: {
      title: titrePartage,
      description,
      url: chemin,
      siteName: "Fondation M",
      locale: "fr_SN",
      type: chemin.startsWith("/recits/") ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title: titrePartage, description },
  };
}
