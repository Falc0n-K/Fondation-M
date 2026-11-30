// Adresse publique du site : une seule source pour le plan du site, robots.txt, les URL canoniques
// et les données structurées. NEXT_PUBLIC_SITE_URL la remplace quand le domaine définitif sera choisi.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fondation-m.vercel.app").replace(/\/$/, "");
export const urlAbsolue = (chemin: string) => SITE_URL + (chemin.startsWith("/") ? chemin : `/${chemin}`);

/**
 * Base des URL canoniques et des images de partage. En production, toujours l'adresse publique
 * (VERCEL_URL y désigne le déploiement du jour, pas le domaine) ; en aperçu, l'adresse de l'aperçu.
 */
export const baseMetadonnees = () =>
  new URL(
    process.env.VERCEL_ENV === "production" || !process.env.VERCEL_URL
      ? process.env.NODE_ENV === "production"
        ? SITE_URL
        : "http://localhost:3000"
      : `https://${process.env.VERCEL_URL}`,
  );
