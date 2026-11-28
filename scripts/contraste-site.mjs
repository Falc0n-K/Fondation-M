// Contraste WCAG des couleurs du site public (palette Astre).
// Lancer : node scripts/contraste-site.mjs   (échoue si une paire passe sous son seuil)
// Seuils : 4,5:1 texte normal, 3:1 grand texte (24 px, ou 18,66 px en gras) et éléments graphiques.

const hex = (h) => {
  const v = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
};
/** Couleur rgba posée sur un fond opaque. */
const sur = (avant, alpha, fond) => {
  const a = hex(avant);
  const f = hex(fond);
  return "#" + a.map((c, i) => Math.round(c * alpha + f[i] * (1 - alpha)).toString(16).padStart(2, "0")).join("");
};
const lum = (h) =>
  hex(h)
    .map((c) => c / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
export const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const TERRA = "#c9400c";
const INDIGO = "#23003f";
const PRUNE = "#5b4a73";
const JAUNE = "#fffdb4";
const FOND = "#f7f5f2";
const BEIGE = "#f8f4ec";
const LILAS_CLAIR = "#ece6f3";

// [libellé, texte, fond, seuil]
const paires = [
  ["Bouton terracotta (texte blanc 15 px gras)", "#ffffff", TERRA, 4.5],
  ["Section terracotta : paragraphe #fde8dd (avant correction)", "#fde8dd", TERRA, 4.5],
  ["Section terracotta : paragraphe et légende blancs", "#ffffff", TERRA, 4.5],
  ["Section terracotta : surtitre et lien jaune", JAUNE, TERRA, 4.5],
  ["Section terracotta : puce numérotée (terracotta sur jaune)", TERRA, JAUNE, 4.5],
  ["Surtitre, catégorie, lien « s-more » terracotta sur fond app", TERRA, FOND, 4.5],
  ["Surtitre terracotta sur blanc", TERRA, "#ffffff", 4.5],
  ["Surtitre terracotta sur beige clair", TERRA, BEIGE, 4.5],
  ["Texte secondaire prune sur fond app", PRUNE, FOND, 4.5],
  ["Texte secondaire prune sur blanc", PRUNE, "#ffffff", 4.5],
  ["Section indigo : paragraphe #ece6f3", LILAS_CLAIR, INDIGO, 4.5],
  ["Section indigo : texte #ddd4e8 (pied, chiffres)", "#ddd4e8", INDIGO, 4.5],
  ["Section indigo : surtitre jaune", JAUNE, INDIGO, 4.5],
  ["Bandeau démonstration (indigo sur jaune)", INDIGO, JAUNE, 4.5],
  ["Sommaire actif (indigo sur lilas clair)", INDIGO, LILAS_CLAIR, 4.5],
  ["Sommaire (prune sur lilas clair, survol)", PRUNE, LILAS_CLAIR, 4.5],
  ["Mention « À compléter » (indigo sur jaune)", INDIGO, JAUNE, 4.5],
  ["Avatar : initiale indigo sur lilas clair", INDIGO, LILAS_CLAIR, 4.5],
  ["Avatar : initiale indigo sur terracotta clair", INDIGO, "#fbe9e1", 4.5],
  ["Avatar : initiale blanche sur lilas clair (avant correction)", "#ffffff", LILAS_CLAIR, 4.5],
  ["Cadre photo : libellé prune sur pastille blanche à 88 %", PRUNE, sur("#ffffff", 0.88, "#d9cfc4"), 4.5],
  ["Bloc confirmation (indigo sur vert pâle)", INDIGO, "#e9f4ea", 4.5],
  ["Liens du menu ouvert sur indigo (blanc 85 %)", sur("#ffffff", 0.85, INDIGO), INDIGO, 4.5],
  ["Bandeau photo mobile, pire cas : texte blanc sur photo blanche sous voile à 63 %", "#ffffff", sur("#140024", 0.63, "#ffffff"), 4.5],
  ["Bandeau photo mobile, pire cas : surtitre jaune sur photo blanche sous voile à 63 %", JAUNE, sur("#140024", 0.63, "#ffffff"), 4.5],
  ["Bandeau photo ordinateur, pire cas : texte blanc sous voile à 62 %", "#ffffff", sur("#140024", 0.62, "#ffffff"), 4.5],
  ["Bordure de champ #85779a sur blanc (graphique)", "#85779a", "#ffffff", 3],
  ["Bordure de puce de partage #d6cfe0 sur blanc (avant correction)", "#d6cfe0", "#ffffff", 3],
  ["Bordure de puce de partage #85779a sur blanc", "#85779a", "#ffffff", 3],
  ["Bordure des puces de filtre (blanc 50 %) sur bandeau sombre", sur("#ffffff", 0.5, "#140024"), "#140024", 3],
  ["Signe + des questions (terracotta sur blanc, graphique)", TERRA, "#ffffff", 3],
  ["Focus indigo sur blanc (graphique)", INDIGO, "#ffffff", 3],
  ["Focus jaune sur indigo (graphique)", JAUNE, INDIGO, 3],
  ["Focus jaune sur terracotta (graphique)", JAUNE, TERRA, 3],
  ["Bouton fantôme blanc sur terracotta (bordure)", "#ffffff", TERRA, 3],
];

// Paires connues comme non conformes, gardées pour mémoire : elles ne sont plus utilisées.
const remplacees = new Set([
  "Section terracotta : paragraphe #fde8dd (avant correction)",
  "Avatar : initiale blanche sur lilas clair (avant correction)",
  "Bordure de puce de partage #d6cfe0 sur blanc (avant correction)",
]);

let fautes = 0;
for (const [nom, t, f, seuil] of paires) {
  const r = ratio(t, f);
  const ok = r >= seuil;
  if (!ok && !remplacees.has(nom)) fautes++;
  const etat = ok ? "ok    " : remplacees.has(nom) ? "corrigé" : "ÉCHEC ";
  console.log(`${etat} ${r.toFixed(2).padStart(5)}:1 (seuil ${seuil})  ${nom}  ${t} sur ${f}`);
}
if (fautes) {
  console.error(`\n${fautes} paire(s) sous le seuil AA.`);
  process.exit(1);
}
console.log("\nToutes les paires utilisées respectent le niveau AA.");
