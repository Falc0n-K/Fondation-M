// Exports CSV générés dans le navigateur : séparateur point-virgule et BOM UTF-8,
// pour qu'Excel ouvre le fichier avec les accents et les colonnes au bon endroit.
import { MAINTENANT } from "@/lib/dates";

export const BOM = "﻿";
export const SEPARATEUR = ";";

function cellule(v: string | number | boolean | null | undefined): string {
  const t = v === null || v === undefined ? "" : typeof v === "boolean" ? (v ? "Oui" : "Non") : String(v);
  // Guillemets dès qu'un séparateur, un guillemet ou un retour à la ligne apparaît.
  return /[";\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

/** Contenu CSV, sans BOM : une ligne d'en-têtes puis les lignes, séparées par CRLF. */
export function versCsv(entetes: string[], lignes: (string | number | boolean | null | undefined)[][]): string {
  return [entetes, ...lignes].map((l) => l.map(cellule).join(SEPARATEUR)).join("\r\n");
}

/** Nom de fichier daté du jour de la démo : « demandes-a-traiter-2026-11-26.csv » */
export function nomFichier(base: string, extension = "csv") {
  const propre = base
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${propre}-${MAINTENANT.slice(0, 10)}.${extension}`;
}

/** Déclenche le téléchargement d'un CSV dans le navigateur (Blob, aucune dépendance). */
export function telechargerCsv(nom: string, entetes: string[], lignes: (string | number | boolean | null | undefined)[][]) {
  const blob = new Blob([BOM + versCsv(entetes, lignes)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nom;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
