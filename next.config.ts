import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Photos du site : AVIF d'abord (plus léger), WebP sinon. Cache long : les photos ne changent pas d'adresse.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 },
  // L'ancienne page unique de récit pointe vers le récit qu'elle affichait.
  async redirects() {
    return [
      // L'assistant est un panneau ouvert depuis la barre du haut (Ctrl K) : son ancienne page mène à l'accueil.
      { source: "/fondation/assistant", destination: "/fondation", permanent: true },
      { source: "/recits/article", destination: "/recits/au-bord-de-la-mer", permanent: true },
      // Universités, collèges et lycées partagent l'espace Établissement (un seul persona) : les anciennes adresses y mènent.
      { source: "/universite/intervenants", destination: "/etablissement/tisseurs", permanent: true },
      { source: "/universite/assistant", destination: "/etablissement", permanent: true },
      { source: "/universite/demandes/nouvelle/:etape(besoin|envoi|intervenant)", destination: "/etablissement/demandes/nouvelle", permanent: true },
      { source: "/universite/:chemin*", destination: "/etablissement/:chemin*", permanent: true },
      { source: "/ecole/demander/:reste*", destination: "/etablissement/demandes/nouvelle", permanent: true },
      { source: "/ecole/sessions/annuler", destination: "/etablissement/sessions", permanent: true },
      { source: "/ecole/sessions/:id", destination: "/etablissement/demandes/:id", permanent: true },
      { source: "/ecole/:chemin*", destination: "/etablissement/:chemin*", permanent: true },
    ];
  },
};

export default nextConfig;
