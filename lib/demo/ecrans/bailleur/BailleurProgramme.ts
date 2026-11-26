// Données de démonstration de l'écran BailleurProgramme (maquette design/maquettes/BailleurProgramme.dc.html).
export const BailleurProgramme = {
  labs2: [
    { classe: "m-lab", lab: "Budget utilisé" },
    { classe: "m-big", lab: "18,4 M FCFA" },
    { classe: "m-evol", lab: "Sur 25 M FCFA engagés" },
  ],
  hbars: [
    { texte: "Logistique", classeBar: "m-bar m-bar--a", styleSpan: { width: "45%" }, titre: "45 %" },
    { texte: "Coordination", classeBar: "m-bar", styleSpan: { width: "35%" }, titre: "35 %" },
    { texte: "Outils", classeBar: "m-bar", styleSpan: { width: "20%" }, titre: "20 %" },
  ],
} as const;
