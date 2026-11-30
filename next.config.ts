import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Photos du site : AVIF d'abord (plus léger), WebP sinon. Cache long : les photos ne changent pas d'adresse.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 },
  // L'ancienne page unique de récit pointe vers le récit qu'elle affichait.
  async redirects() {
    return [{ source: "/recits/article", destination: "/recits/au-bord-de-la-mer", permanent: true }];
  },
};

export default nextConfig;
