// Garde-fou d'accessibilité : calcule les ratios de contraste WCAG 2.1 des paires
// couleur de texte et fond des classes clés, telles que les feuilles de style les
// définissent réellement (astre.css, puis astre-plus.css, puis app/styles/*.css, la
// dernière déclaration l'emporte), et des couleurs posées dans les composants
// (graphiques SVG, couleurs d'établissement de l'agenda).
// Échoue sous AA : 4,5:1 pour le texte courant, 3:1 pour le grand texte et les éléments graphiques.
// Lancé par `npm run check:contraste` et par la CI.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FEUILLES = [
  "app/astre.css",
  "app/astre-plus.css",
  ...readdirSync("app/styles").filter((f) => f.endsWith(".css")).sort().map((f) => join("app/styles", f)),
];
const SEUIL = { texte: 4.5, grand: 3, graphique: 3 };

/* ------------------------------ Lecture des CSS ------------------------------ */

// Règles de premier niveau seulement (hors @media) : ce sont les couleurs de base.
function regles(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const sortie = [];
  let i = 0;
  let profondeur = 0;
  let debut = 0;
  let dansMedia = false;
  while (i < css.length) {
    const c = css[i];
    if (c === "{") {
      const tete = css.slice(debut, i).trim();
      if (profondeur === 0 && tete.startsWith("@")) {
        dansMedia = true;
        profondeur++;
        debut = i + 1;
      } else {
        const fin = css.indexOf("}", i);
        if (!dansMedia && profondeur === 0) sortie.push({ selecteurs: decouper(tete), corps: css.slice(i + 1, fin) });
        i = fin;
        debut = fin + 1;
      }
    } else if (c === "}") {
      profondeur = Math.max(0, profondeur - 1);
      if (profondeur === 0) dansMedia = false;
      debut = i + 1;
    }
    i++;
  }
  return sortie;
}

function decouper(liste) {
  const parts = [];
  let n = 0;
  let cour = "";
  for (const c of liste) {
    if (c === "(") n++;
    if (c === ")") n--;
    if (c === "," && n === 0) {
      parts.push(cour);
      cour = "";
    } else cour += c;
  }
  parts.push(cour);
  return parts.map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean);
}

const props = new Map(); // sélecteur -> { propriété: valeur }
const variables = {};
for (const f of FEUILLES) {
  for (const r of regles(readFileSync(f, "utf8"))) {
    for (const decl of r.corps.split(";")) {
      const k = decl.indexOf(":");
      if (k < 0) continue;
      const nom = decl.slice(0, k).trim();
      const valeur = decl.slice(k + 1).replace(/!important/, "").trim();
      for (const s of r.selecteurs) {
        if (nom.startsWith("--") && (s === ".m" || s === ":root")) variables[nom] = valeur;
        if (!props.has(s)) props.set(s, {});
        props.get(s)[nom] = valeur;
      }
    }
  }
}

/* ------------------------------ Couleurs ------------------------------ */

function resoudre(v) {
  let garde = 0;
  while (v && v.includes("var(") && garde++ < 5) v = v.replace(/var\((--[\w-]+)(?:,\s*([^)]+))?\)/, (_, n, repli) => variables[n] ?? repli ?? "");
  return v;
}

const NOMMEES = { white: "#ffffff", "#fff": "#ffffff", black: "#000000" };
function couleur(v) {
  v = resoudre(v ?? "").trim();
  const m = v.match(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b/);
  if (!m) return null;
  let t = NOMMEES[m[0].toLowerCase()] ?? m[0];
  if (t.startsWith("rgb")) {
    const [r, g, b, a = 1] = t.match(/[\d.]+/g).map(Number);
    return { r, g, b, a };
  }
  t = t.slice(1);
  if (t.length === 3) t = [...t].map((x) => x + x).join("");
  const n = (k) => parseInt(t.slice(k, k + 2), 16);
  return { r: n(0), g: n(2), b: n(4), a: t.length === 8 ? n(6) / 255 : 1 };
}

const melanger = (haut, bas, a = haut.a) => ({
  r: haut.r * a + bas.r * (1 - a),
  g: haut.g * a + bas.g * (1 - a),
  b: haut.b * a + bas.b * (1 - a),
  a: 1,
});
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
const hex = (c) => "#" + [c.r, c.g, c.b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");

/** Valeur d'une propriété pour un sélecteur exact (la dernière déclaration l'emporte). */
function lire(selecteur, ...noms) {
  const p = props.get(selecteur);
  if (!p) throw new Error(`sélecteur introuvable dans les feuilles : ${selecteur}`);
  for (const n of noms) if (p[n] !== undefined) return p[n];
  return undefined;
}

/* ------------------------------ Paires vérifiées ------------------------------ */

const BLANC = "#ffffff";
const FOND_APP = "#f7f5f2";
const BEIGE = "#f8f4ec";
const TERRACOTTA = "#c9400c";
const INDIGO = "#23003f";

// texte : sélecteur dont on lit `color` (ou une couleur littérale) ; fond : sélecteur dont on lit
// background(-color), ou une couleur littérale ; sous : ce qu'il y a derrière un fond translucide.
// opacite : sélecteur dont l'opacité s'applique au texte.
const PAIRES = [
  // Pastilles de statut et textes d'état, sur carte blanche, fond de l'app et beige
  ...[".m-alerte", ".m-doux", ".m-ok", ".m-neutre", ".m-erreur"].flatMap((s) =>
    [BLANC, FOND_APP, BEIGE].map((f) => ({ nom: `${s} sur ${f}`, texte: s, fond: f })),
  ),
  { nom: "m-st (statut) hérite de l'encre", texte: INDIGO, fond: BLANC },
  { nom: "m-tag", texte: ".m-tag", fond: ".m-tag" },
  { nom: "m-onglets compteur", texte: ".m-onglets i", fond: ".m-onglets i" },
  { nom: "m-tabs compteur", texte: ".m-tabs i", fond: ".m-tabs i" },
  { nom: "m-demo (pastille de démo)", texte: ".m-demo", fond: ".m-demo" },
  { nom: "x-chip", texte: INDIGO, fond: ".x-chip" },
  { nom: "x-chip--a", texte: ".x-chip--a", fond: ".x-chip--a" },
  { nom: "x-chip--ok", texte: ".x-chip--ok", fond: ".x-chip--ok" },
  { nom: "m-delai", texte: INDIGO, fond: ".m-delai" },
  { nom: "m-info p", texte: ".m-info p", fond: ".m-info" },
  // Boutons
  { nom: "m-btn", texte: ".m-btn", fond: ".m-btn" },
  { nom: "m-btn--accent", texte: ".m-btn--accent", fond: ".m-btn--accent" },
  { nom: "m-btn--accent au survol", texte: BLANC, fond: ".m a.m-btn--accent:hover" },
  { nom: "m-btn--plein", texte: ".m-btn--plein", fond: ".m-btn--plein" },
  { nom: "m-filtres actif", texte: ".m-filtres [aria-current]", fond: ".m-filtres [aria-current]" },
  { nom: "m-filtres compteur", texte: INDIGO, fond: BLANC, opacite: ".m-filtres i" },
  { nom: "m-pills actif", texte: ".m-pills button[aria-pressed=true]", fond: ".m-pills button[aria-pressed=true]" },
  // Menu latéral sur terracotta
  { nom: "m-nav lien", texte: ".m-nav a", fond: ".m-side" },
  { nom: "m-nav lien survolé", texte: ".m-nav a", fond: ".m-side a:hover" },
  { nom: "m-nav lien actif", texte: TERRACOTTA, fond: BLANC },
  { nom: "m-nav compteur", texte: ".m-nav i", fond: ".m-nav i" },
  { nom: "m-logo", texte: ".m-logo", fond: ".m-side" },
  { nom: "m-user fonction", texte: ".m-user span", fond: ".m-side" },
  { nom: "m-beta (mention bêta)", texte: BLANC, fond: ".m-side", opacite: ".m-beta" },
  { nom: "m-role select", texte: ".m-role select", fond: ".m-role select", sous: TERRACOTTA },
  { nom: "m-bell compteur", texte: ".m-bell i", fond: ".m-bell i" },
  { nom: "barre du bas, entrée active", texte: TERRACOTTA, fond: BLANC },
  { nom: "barre du bas, entrée", texte: "#5b4a73", fond: BLANC },
  // Onglets
  { nom: "m-onglets lien", texte: ".m-onglets a", fond: FOND_APP },
  { nom: "m-onglets actif", texte: ".m-onglets a[aria-current]", fond: FOND_APP },
  { nom: "m-tabs bouton", texte: ".m-tabs button", fond: FOND_APP },
  // Toasts
  { nom: "m-toast", texte: ".m-toast", fond: ".m-toast" },
  { nom: "m-toast-annuler", texte: ".m-toast-annuler", fond: ".m-toast-annuler" },
  { nom: "m-toast-x", texte: ".m-toast-x", fond: ".m-toast" },
  { nom: "m-evitement", texte: ".m-evitement", fond: INDIGO },
  // Agenda
  { nom: "ag-mini jour hors du mois", texte: ".ag-mini-grille a.hors", fond: BLANC },
  { nom: "ag-mini jour choisi", texte: ".ag-mini-grille a.choisi", fond: ".ag-mini-grille a.choisi" },
  { nom: "ag-mini aujourd'hui", texte: ".ag-mini-grille a.auj", fond: ".ag-mini-grille a.auj" },
  { nom: "ag-mois jour hors du mois", texte: ".ag-case.hors .ag-num", fond: ".ag-case.hors" },
  { nom: "ag-mois aujourd'hui", texte: BLANC, fond: TERRACOTTA },
  { nom: "ag-entetes aujourd'hui", texte: ".ag-entetes .auj b", fond: ".ag-entetes .auj b" },
  { nom: "ag-heures", texte: "#5b4a73", fond: BLANC },
  { nom: "ag-plus", texte: ".ag-plus", fond: BLANC },
  { nom: "ag-ev--vide trait", texte: ".ag-ev--vide", prop: "border-left-color", fond: BLANC, type: "graphique" },
  { nom: "ag-maintenant", texte: TERRACOTTA, fond: BLANC, type: "graphique" },
  // Légendes et textes de graphiques
  { nom: "m-chart text", texte: ".m-chart text", prop: "fill", fond: BLANC },
  { nom: "m-lab (légendes)", texte: ".m-lab", fond: BLANC },
  { nom: "m-note", texte: ".m-note", fond: BLANC },
  { nom: "m-bar remplissage", texte: ".m-bar span", prop: "background", fond: ".m-bar", type: "graphique" },
  { nom: "m-bar--a remplissage", texte: ".m-bar--a span", prop: "background", fond: ".m-bar", type: "graphique" },
  // Éléments graphiques et contrôles
  { nom: "m-switch éteint", texte: ".m-switch input", prop: "background", fond: BLANC, type: "graphique" },
  { nom: "m-switch allumé", texte: ".m-switch input:checked", prop: "background", fond: BLANC, type: "graphique" },
  { nom: "m-in contour", texte: ".m-in", prop: "border", fond: BLANC, type: "graphique" },
  { nom: "m-no-ico", texte: ".m-no-ico", fond: BLANC },
  { nom: "étoiles vides", texte: ".x-stars label", fond: ".x-stars label", type: "graphique" },
  { nom: "alerte moyenne, icône", texte: ".al-it.lv-m .al-ic", fond: ".al-it.lv-m .al-ic", type: "graphique" },
  { nom: "alerte haute, icône", texte: ".al-ic", fond: ".al-ic", type: "graphique" },
  { nom: "g-mini jour hors du mois", texte: ".g-mini td.o", fond: BLANC },
  // États (qualité)
  { nom: "q-etat paragraphe", texte: ".q-etat p", fond: ".q-etat" },
  { nom: "q-etat surtitre", texte: ".q-etat .m-eye", fond: ".q-etat" },
  { nom: "m-vide", texte: ".m-vide p", fond: BLANC },
  // Site public
  { nom: "bandeau de démonstration", texte: ".s-bandeau-demo", fond: ".s-bandeau-demo" },
  { nom: "a-demo détail", texte: ".a-demo span", fond: ".a-demo" },
];

/* ------------------- Couleurs posées dans les composants ------------------- */

const lireFichier = (f) => readFileSync(f, "utf8");

// Agenda : une couleur par établissement (fond clair, trait foncé, texte indigo).
const agenda = lireFichier("components/fondation/agenda.tsx");
for (const [, id, fond, trait] of agenda.matchAll(/(\w+): \{ fond: "(#[0-9a-f]{6})", trait: "(#[0-9a-f]{6})" \}/gi)) {
  PAIRES.push({ nom: `agenda ${id} : texte sur fond`, texte: INDIGO, fond });
  PAIRES.push({ nom: `agenda ${id} : trait sur fond`, texte: trait, fond, type: "graphique" });
  PAIRES.push({ nom: `agenda ${id} : pastille de légende`, texte: trait, fond: BLANC, type: "graphique" });
}

// Graphique « demandes par jour » de l'accueil Fondation et données de démo associées.
const accueil = lireFichier("components/fondation/accueil.tsx");
const barres = accueil.match(/const COULEURS = \[([^\]]+)\]/)?.[1].match(/#[0-9a-f]{6}/gi) ?? [];
const donnees = [...lireFichier("lib/demo/donnees.ts").matchAll(/couleur: "(#[0-9a-f]{6})"/gi)].map((m) => m[1]);
for (const c of new Set([...barres, ...donnees])) PAIRES.push({ nom: `barre de graphique ${c}`, texte: c, fond: BLANC, type: "graphique" });

// Courbes et anneaux : traits épais (2 px et plus) des graphiques SVG. Les pistes grises sous
// les anneaux de progression sont décoratives (la part remplie porte l'information) : exclues.
const PISTES = new Set(["#ececf0", "#ece8f0"]);
for (const f of ["components/fondation/accueil.tsx", "components/beta/bailleur.tsx"]) {
  const src = lireFichier(f);
  for (const [, c, ep] of src.matchAll(/stroke="(#[0-9a-f]{6})"\s+strokeWidth=\{?"?([\d.]+)/gi))
    if (Number(ep) >= 2 && !PISTES.has(c.toLowerCase())) PAIRES.push({ nom: `${f.split("/").pop()} : trait ${c}`, texte: c, fond: BLANC, type: "graphique" });
  for (const [, c] of src.matchAll(/style=\{\{[^}]*fill: "(#[0-9a-f]{6})"/gi))
    PAIRES.push({ nom: `${f.split("/").pop()} : texte SVG ${c}`, texte: c, fond: c === BLANC ? INDIGO : BLANC });
}

// Carte de proximité (proposition d'un tisseur) : points sur le fond de carte.
const proposer = lireFichier("components/fondation/proposer.tsx");
const fondCarte = proposer.match(/<rect width="100" height="100" fill="(#[0-9a-f]{6})"/i)?.[1];
for (const [, c] of proposer.matchAll(/<i style=\{\{ background: "(#[0-9a-f]{6})" \}\} \/>/gi))
  PAIRES.push({ nom: `carte de proximité : point ${c}`, texte: c, fond: fondCarte, type: "graphique" });

/* ------------------------------ Calcul ------------------------------ */

const estSelecteur = (v) => typeof v === "string" && !v.startsWith("#");
function valeurTexte(p) {
  if (!estSelecteur(p.texte)) return couleur(p.texte);
  const v = p.prop ? lire(p.texte, p.prop, p.prop === "background" ? "background-color" : p.prop) : lire(p.texte, "color");
  return couleur(v ?? INDIGO);
}
function valeurFond(p) {
  if (!estSelecteur(p.fond)) return couleur(p.fond);
  return couleur(lire(p.fond, "background-color", "background") ?? BLANC);
}

const lignes = [];
let fautes = 0;
for (const p of PAIRES) {
  const type = p.type ?? "texte";
  let fond;
  let texte;
  try {
    fond = valeurFond(p);
    texte = valeurTexte(p);
  } catch (e) {
    lignes.push(`  ERREUR  ${p.nom} : ${e.message}`);
    fautes++;
    continue;
  }
  if (!fond || !texte) {
    lignes.push(`  ERREUR  ${p.nom} : couleur illisible`);
    fautes++;
    continue;
  }
  if (fond.a < 1) fond = melanger(fond, couleur(p.sous ?? BLANC));
  if (texte.a < 1) texte = melanger(texte, fond);
  if (p.opacite) {
    const o = Number(lire(p.opacite, "opacity") ?? 1);
    texte = melanger(texte, fond, o);
  }
  const r = ratio(texte, fond);
  const ok = r >= SEUIL[type] - 1e-9;
  if (!ok) fautes++;
  lignes.push(`  ${ok ? "ok    " : "ÉCHEC "}  ${r.toFixed(2).padStart(5)}:1  (${type}, min ${SEUIL[type]})  ${p.nom}  ${hex(texte)} sur ${hex(fond)}`);
}

console.log(`check:contraste : ${PAIRES.length} paires vérifiées\n${lignes.join("\n")}`);
if (fautes) {
  console.error(`\ncheck:contraste : ${fautes} paire(s) sous le seuil AA`);
  process.exit(1);
}
console.log("\ncheck:contraste : toutes les paires atteignent le niveau AA.");
