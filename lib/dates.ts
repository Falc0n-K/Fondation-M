// Dates de la démo, sans fuseau : Dakar vit à l'heure GMT toute l'année.
// Une date s'écrit "2026-12-04T15:00" (ou "2026-12-04" pour un jour entier).

// Le « jour J » de la démo : toutes les échéances se calculent depuis ce moment.
export const MAINTENANT = "2026-11-26T09:00";

const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const JOURS_COURTS = ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."];
const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];
const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

function parties(iso: string) {
  const [d, h = "00:00"] = iso.split("T");
  const [a, m, j] = d.split("-").map(Number);
  const [hh, mm] = h.split(":").map(Number);
  return { a, m, j, hh, mm };
}

export function versMs(iso: string): number {
  const p = parties(iso);
  return Date.UTC(p.a, p.m - 1, p.j, p.hh, p.mm);
}

export function depuisMs(ms: number): string {
  const d = new Date(ms);
  const z = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())}T${z(d.getUTCHours())}:${z(d.getUTCMinutes())}`;
}

export function ajouterHeures(iso: string, heures: number): string {
  return depuisMs(versMs(iso) + heures * 3600_000);
}

function jourSemaine(iso: string) {
  return new Date(versMs(iso)).getUTCDay();
}

export function heure(iso: string): string {
  const p = parties(iso);
  return p.mm ? `${p.hh} h ${String(p.mm).padStart(2, "0")}` : `${p.hh} h`;
}

/** « vendredi 4 décembre » */
export function jourLong(iso: string): string {
  const p = parties(iso);
  return `${JOURS[jourSemaine(iso)]} ${p.j === 1 ? "1er" : p.j} ${MOIS[p.m - 1]}`;
}

/** « Vendredi 4 décembre, 15 h » */
export function dateLongue(iso: string): string {
  const t = `${jourLong(iso)}, ${heure(iso)}`;
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** « 4 déc., 15 h » */
export function dateCourte(iso: string, avecHeure = true): string {
  const p = parties(iso);
  return `${p.j} ${MOIS_COURTS[p.m - 1]}${avecHeure ? `, ${heure(iso)}` : ""}`;
}

/** « Ven. 4 déc. » */
export function jourCourt(iso: string): string {
  const p = parties(iso);
  return `${JOURS_COURTS[jourSemaine(iso)]} ${p.j} ${MOIS_COURTS[p.m - 1]}`;
}

/** « 24 nov., 8 h » ou « aujourd'hui, 8 h » selon la distance au jour de la démo */
export function quand(iso: string, maintenant = MAINTENANT): string {
  const jours = Math.round((debutJour(maintenant) - debutJour(iso)) / 86_400_000);
  if (jours === 0) return `Aujourd'hui, ${heure(iso)}`;
  if (jours === 1) return `Hier, ${heure(iso)}`;
  if (jours > 1 && jours < 7) return `Il y a ${jours} jours`;
  return dateCourte(iso);
}

function debutJour(iso: string) {
  return versMs(iso.split("T")[0]);
}

/** Délai lisible avant une échéance : « dans 23 h », « demain à 8 h », « dépassée depuis 2 h » */
export function echeance(iso: string, maintenant = MAINTENANT): string {
  const ecart = versMs(iso) - versMs(maintenant);
  const h = Math.round(ecart / 3600_000);
  if (ecart < 0) return `dépassée depuis ${Math.max(1, -h)} h`;
  if (h < 12) return `dans ${Math.max(1, h)} h`;
  const jours = Math.round((debutJour(iso) - debutJour(maintenant)) / 86_400_000);
  if (jours === 1) return `demain à ${heure(iso)}`;
  if (jours === 0) return `aujourd'hui à ${heure(iso)}`;
  return `dans ${jours} jours`;
}

export function joursEntre(debut: string, fin: string): number {
  return Math.round((debutJour(fin) - debutJour(debut)) / 86_400_000);
}

export function estPasse(iso: string, maintenant = MAINTENANT): boolean {
  return versMs(iso) < versMs(maintenant);
}

/** Lundi de la semaine d'une date, au format « 05/10 » */
export function semaine(iso: string): string {
  const ms = debutJour(iso);
  const j = new Date(ms).getUTCDay();
  const lundi = new Date(ms - ((j + 6) % 7) * 86_400_000);
  return `${String(lundi.getUTCDate()).padStart(2, "0")}/${String(lundi.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function trimestre(iso: string): string {
  const p = parties(iso);
  return `${p.a}-T${Math.ceil(p.m / 3)}`;
}

export function nombre(n: number, decimales = 0): string {
  // Formatage maison : identique côté serveur et navigateur (pas d'écart d'hydratation).
  const [ent, dec] = n.toFixed(decimales).split(".");
  const groupe = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return dec ? `${groupe},${dec}` : groupe;
}
