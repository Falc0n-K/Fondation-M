// Données de démonstration de l'écran BailleurProgramme (maquette design/maquettes/BailleurProgramme.dc.html).
export const BailleurProgramme = {
  labs: [
    { classe: "m-lab", lab: "Jeunes touchés" },
    { classe: "m-big", lab: "640" },
    { classe: "m-evol", lab: "Objectif 800" },
  ],
  labs2: [
    { classe: "m-lab", lab: "Budget utilisé" },
    { classe: "m-big", lab: "18,4 M FCFA" },
    { classe: "m-evol", lab: "Sur 25 M FCFA engagés" },
  ],
  lignes: [
    {
      date: "4 déc.",
      universite: "Université Gaston Berger",
      presents: "À venir",
      classeTd: "m-doux",
      note: "Pas encore notée",
    },
    {
      date: "21 nov.",
      universite: "Université Cheikh Anta Diop",
      presents: "58",
      classeTd: undefined,
      note: "4,8",
    },
    {
      date: "7 nov.",
      universite: "Université Alioune Diop",
      presents: "36",
      classeTd: undefined,
      note: "4,5",
    },
    {
      date: "24 oct.",
      universite: "Université Assane Seck",
      presents: "44",
      classeTd: undefined,
      note: "4,6",
    },
  ],
  hbars: [
    { texte: "Logistique", classeBar: "m-bar m-bar--a", styleSpan: { width: "45%" }, titre: "45 %" },
    { texte: "Coordination", classeBar: "m-bar", styleSpan: { width: "35%" }, titre: "35 %" },
    { texte: "Outils", classeBar: "m-bar", styleSpan: { width: "20%" }, titre: "20 %" },
  ],
} as const;
