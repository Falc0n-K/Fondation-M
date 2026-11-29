"use client";

import type { Demande } from "@/lib/demo/monde";
import { dateCourte } from "@/lib/dates";
import { PARCOURS, statut } from "@/lib/statuts";

/** Timeline d'une demande : les étapes passées (datées), l'étape en cours, puis celles à venir. */
export function FriseDemande({ d, vue = "fondation" }: { d: Demande; vue?: "fondation" | "etablissement" }) {
  const atteints = new Set(d.historique.map((h) => h.statut).filter(Boolean));
  const rang = PARCOURS.indexOf(d.statut);
  const restantes = d.statut === "annulee" ? [] : PARCOURS.slice(rang + 1).filter((s) => !atteints.has(s));
  return (
    <ol className="m-frise">
      {d.historique.map((h, i) => {
        const dernier = i === d.historique.length - 1;
        const enCours = dernier && !["evaluee", "annulee"].includes(d.statut);
        return (
          <li key={i} data-e={h.statut === "annulee" ? "annule" : enCours ? "cours" : "fait"}>
            <b>{h.quoi}</b>
            <small>
              {vue === "etablissement" && h.qui.includes("coordination") ? "La Fondation" : h.qui}, {dateCourte(h.quand)}
            </small>
            {h.motif ? <span className="m-motif">« {h.motif} »</span> : null}
          </li>
        );
      })}
      {restantes.map((s) => (
        <li key={s} data-e="avenir">
          <b>{statut(s).etape}</b>
          <small>À venir</small>
        </li>
      ))}
    </ol>
  );
}
