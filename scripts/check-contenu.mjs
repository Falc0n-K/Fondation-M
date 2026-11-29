// Garde-fou éditorial : échoue si un texte provisoire ou un tiret long revient dans le code livré.
// Lancé par `npm run check:contenu` et par la CI.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const DOSSIERS = ["app", "lib", "components"];
const EXTENSIONS = new Set([".ts", ".tsx", ".css", ".mjs", ".js"]);
const MOTIFS = [
  { nom: "crochets de texte provisoire « [ ... ] »", re: /\[\s*(\.\.\.|…)\s*\]/ },
  { nom: "texte entre crochets à compléter", re: /\[[^\]\n]*(à remplacer|exemple|à compléter|XXX)[^\]\n]*\]/i },
  { nom: "« à remplacer »", re: /à remplacer/i },
  { nom: "« exemple »", re: /\bexemples?\b/i },
  { nom: "« Exemples de valeurs »", re: /Exemples de valeurs/i },
  { nom: "tiret long ou moyen (— –)", re: /[—–]/ },
  { nom: "lorem ipsum", re: /lorem ipsum/i },
];

function fichiers(dossier) {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return fichiers(chemin);
    return EXTENSIONS.has(extname(nom)) ? [chemin] : [];
  });
}

const fautes = [];
for (const f of DOSSIERS.flatMap(fichiers)) {
  readFileSync(f, "utf8")
    .split("\n")
    .forEach((ligne, i) => {
      for (const m of MOTIFS) if (m.re.test(ligne)) fautes.push(`${f}:${i + 1}  ${m.nom}\n    ${ligne.trim().slice(0, 140)}`);
    });
}

if (fautes.length) {
  console.error(`check:contenu : ${fautes.length} texte(s) à reprendre\n\n${fautes.join("\n")}`);
  process.exit(1);
}
console.log("check:contenu : aucun texte provisoire, aucun tiret long.");
