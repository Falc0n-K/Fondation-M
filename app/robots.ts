import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/fondation", "/universite", "/ecole", "/intervenant", "/bailleur", "/entreprise", "/etudiant", "/activer", "/invitation"],
    },
    sitemap: "https://fondation-m.vercel.app/sitemap.xml",
  };
}
