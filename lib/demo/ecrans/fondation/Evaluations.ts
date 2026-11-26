// Données de démonstration de l'écran Evaluations (maquette design/maquettes/Evaluations.dc.html).
export const Evaluations = {
  labs: [
    { classe: "m-lab", lab: "Avis reçus" },
    { classe: "m-big", lab: "744" },
    { classe: "m-evol", lab: "Taux de réponse 58 %" },
  ],
  labs2: [
    { classe: "m-lab", lab: "Sessions sous 4" },
    { classe: "m-big m-alerte", lab: "2" },
    { classe: "m-evol", lab: "À regarder avec les intervenants" },
  ],
  hbars: [
    { texte: "5", styleSpan: { width: "80%" }, titre: "25" },
    { texte: "4", styleSpan: { width: "16%" }, titre: "5" },
    { texte: "3", styleSpan: { width: "3%" }, titre: "1" },
    { texte: "2", styleSpan: { width: "0" }, titre: "0" },
    { texte: "1", styleSpan: { width: "0" }, titre: "0" },
  ],
  lignes: [
    { n: "UCAD, numérique", classeP: "m-s m-ok", s: "4,8" },
    { n: "UGB, droit", classeP: "m-s m-ok", s: "4,6" },
    { n: "UADB, orientation", classeP: "m-s m-alerte", s: "3,8" },
    { n: "UT, numérique", classeP: "m-s m-doux", s: "3 avis" },
  ],
} as const;
