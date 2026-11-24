// Données de démonstration de l'écran RapportGenerer (maquette design/maquettes/RapportGenerer.dc.html).
export const RapportGenerer = {
  checks: [
    { checked: true, texte: "Les chiffres clés : jeunes, présence, heures, satisfaction" },
    { checked: true, texte: "La répartition par établissement et par secteur" },
    { checked: true, texte: "Trois visages : un intervenant, un établissement, une parole d'élève anonyme" },
    { checked: true, texte: "Les photos des rencontres" },
    { checked: false, texte: "Le détail session par session" },
  ],
  ns: [
    { classe: "m-n", n: "Trimestre 3, 2026" },
    { classe: "m-t", n: "Santé et orientation" },
    { classe: "m-s m-ok", n: "Publié le 10 oct." },
  ],
  ns2: [
    { classe: "m-n", n: "Bilan 2025" },
    { classe: "m-t", n: "Insertion" },
    { classe: "m-s m-ok", n: "Publié le 15 janv." },
  ],
  divs: [
    { titre: "640", texte: "jeunes" },
    { titre: "88 %", texte: "présence" },
    { titre: "4,6", texte: "sur 5" },
  ],
} as const;
