import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site/url";

// Seul le site public est indexé : les espaces connectés, l'activation et les documents imprimables restent hors des moteurs.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/fondation", "/etablissement", "/universite", "/ecole", "/intervenant", "/bailleur", "/entreprise", "/etudiant", "/activer", "/invitation", "/documents", "/contact/merci"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
