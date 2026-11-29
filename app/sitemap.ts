import type { MetadataRoute } from "next";

const base = "https://fondation-m.vercel.app";
const pages = ["", "/la-fondation", "/universites", "/devenir-tisseur", "/recits", "/recits/article", "/soutenir", "/questions", "/contact", "/mentions-legales", "/inscription", "/connexion"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: base + p, changeFrequency: "monthly", priority: p === "" ? 1 : 0.6 }));
}
