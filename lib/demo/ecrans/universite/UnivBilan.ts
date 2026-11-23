// Données de démonstration de l'écran UnivBilan (maquette design/maquettes/UnivBilan.dc.html).
export const UnivBilan = {
  cards: [
    { lab: "Présents", big: "41", evol: "Sur 45 inscrits" },
    { lab: "Avis", big: "23", evol: "Taux de réponse 56 %" },
    { lab: "Note moyenne", big: "4,6", evol: "« Y voir plus clair »" },
  ],
  hbars: [
    { texte: "5", styleSpan: { width: "65%" }, titre: "15" },
    { texte: "4", styleSpan: { width: "26%" }, titre: "6" },
    { texte: "3", styleSpan: { width: "9%" }, titre: "2" },
    { texte: "2", styleSpan: { width: "0" }, titre: "0" },
    { texte: "1", styleSpan: { width: "0" }, titre: "0" },
  ],
} as const;
