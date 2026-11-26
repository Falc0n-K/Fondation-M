"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

/** Filtres reflétés dans l'URL : ?statut=a-traiter&q=ugb&page=2 */
export function useFiltresUrl() {
  const params = useSearchParams();
  const router = useRouter();
  const chemin = usePathname();
  const lire = useCallback((cle: string, defaut = "") => params.get(cle) ?? defaut, [params]);
  const ecrire = useCallback(
    (changes: Record<string, string | null>) => {
      const p = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(changes)) {
        if (v === null || v === "") p.delete(k);
        else p.set(k, v);
      }
      if (!("page" in changes)) p.delete("page");
      const qs = p.toString();
      router.replace(qs ? `${chemin}?${qs}` : chemin, { scroll: false });
    },
    [params, router, chemin],
  );
  const lien = useCallback(
    (changes: Record<string, string | null>) => {
      const p = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(changes)) {
        if (v === null || v === "") p.delete(k);
        else p.set(k, v);
      }
      if (!("page" in changes)) p.delete("page");
      const qs = p.toString();
      return qs ? `${chemin}?${qs}` : chemin;
    },
    [params, chemin],
  );
  return { lire, ecrire, lien };
}

export function paginer<T>(liste: T[], page: number, parPage: number) {
  const pages = Math.max(1, Math.ceil(liste.length / parPage));
  const p = Math.min(Math.max(1, page), pages);
  const debut = (p - 1) * parPage;
  const items = liste.slice(debut, debut + parPage);
  return { items, page: p, pages, de: liste.length ? debut + 1 : 0, a: debut + items.length, total: liste.length };
}
