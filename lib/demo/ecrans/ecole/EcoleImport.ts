// Données de démonstration de l'écran EcoleImport (maquette design/maquettes/EcoleImport.dc.html).
export const EcoleImport = {
  lignes: [
    {
      prenom: "Awa",
      nom: "Ndiaye",
      classe: "Terminale L",
      filiereVisee: "Droit",
      telParentOu: "77 123 45 67",
    },
    {
      prenom: "Moussa",
      nom: "Faye",
      classe: "1re S2",
      filiereVisee: "Médecine",
      telParentOu: "76 234 56 78",
    },
    {
      prenom: "Seynabou",
      nom: "Diouf",
      classe: "Terminale S1",
      filiereVisee: "Ingénierie",
      telParentOu: "70 345 67 89",
    },
  ],
  tds: [{ col: "Ibrahima" }, { col: "Ba" }, { col: "2nde C" }],
  tds2: [{ err: "manquant" }, { err: "manquant" }, { err: "À compléter" }],
  tds3: [
    { col: "Fatou" },
    { col: "Guèye" },
    { col: "1re S2" },
    { col: "Pharmacie" },
    { col: "77 456 78 90" },
  ],
  lignes2: [
    { n: "Prêts à importer", classeP: "m-s m-ok", s: "211" },
    { n: "À compléter", classeP: "m-s m-alerte", s: "1" },
    { n: "Doublons ignorés", classeP: "m-s m-doux", s: "0" },
  ],
} as const;
