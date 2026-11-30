import type { MetadataRoute } from "next";
import { recits } from "@/lib/site/recits";
import { SITE_URL } from "@/lib/site/url";

// Plan du site : pages publiques et un lien par récit (généré depuis lib/site/recits.ts).
const PAGES: { chemin: string; priorite: number; frequence: "weekly" | "monthly" | "yearly" }[] = [
  { chemin: "", priorite: 1, frequence: "weekly" },
  { chemin: "/la-fondation", priorite: 0.8, frequence: "monthly" },
  { chemin: "/universites", priorite: 0.9, frequence: "monthly" },
  { chemin: "/devenir-tisseur", priorite: 0.9, frequence: "monthly" },
  { chemin: "/soutenir", priorite: 0.8, frequence: "monthly" },
  { chemin: "/recits", priorite: 0.7, frequence: "weekly" },
  { chemin: "/questions", priorite: 0.6, frequence: "monthly" },
  { chemin: "/contact", priorite: 0.6, frequence: "yearly" },
  { chemin: "/inscription", priorite: 0.5, frequence: "yearly" },
  { chemin: "/mentions-legales", priorite: 0.2, frequence: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const liste = recits();
  const dernier = liste[0]?.date;
  return [
    ...PAGES.map((p) => ({
      url: SITE_URL + (p.chemin || "/"),
      lastModified: p.chemin === "/recits" || p.chemin === "" ? dernier : undefined,
      changeFrequency: p.frequence,
      priority: p.priorite,
    })),
    ...liste.map((r) => ({ url: `${SITE_URL}/recits/${r.slug}`, lastModified: r.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
