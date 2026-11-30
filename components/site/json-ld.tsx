import { urlAbsolue, SITE_URL } from "@/lib/site/url";

// Données structurées schema.org (JSON-LD) : aident les moteurs de recherche à comprendre
// qui est la Fondation, ce que contient chaque page et où elle se situe dans le site.
type Objet = Record<string, unknown>;

export function JsonLd({ donnees }: { donnees: Objet | Objet[] }) {
  const json = JSON.stringify(Array.isArray(donnees) ? donnees : donnees).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const organisation = (): Objet => ({
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${SITE_URL}/#organisation`,
  name: "Fondation M",
  alternateName: "Les tisseurs de destins",
  url: SITE_URL,
  logo: urlAbsolue("/apple-icon"),
  description:
    "La Fondation M relie des jeunes du Sénégal à des professionnels engagés, les tisseurs de destins, pour les aider à choisir leur voie.",
  founder: { "@type": "Person", name: "Amadou Diaw" },
  address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
  email: "contact@fondation-m.sn",
  areaServed: { "@type": "Country", name: "Sénégal" },
});

export const siteWeb = (): Objet => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  name: "Fondation M",
  url: SITE_URL,
  inLanguage: "fr-SN",
  publisher: { "@id": `${SITE_URL}/#organisation` },
});

/** Fil d'Ariane : [["Récits", "/recits"], ["Titre", "/recits/slug"]] (l'accueil est ajouté en tête). */
export const filAriane = (etapes: [string, string][]): Objet => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Accueil", "/"] as [string, string], ...etapes].map(([name, chemin], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: urlAbsolue(chemin),
  })),
});
