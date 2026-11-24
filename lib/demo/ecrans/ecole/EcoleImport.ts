// Données de démonstration de l'écran EcoleImport (maquette design/maquettes/EcoleImport.dc.html).
export const EcoleImport = {
  lignes: [
    {
      prenom: "Awa",
      nom: "Ndiaye",
      classe: "Terminale L",
      filiereVisee: "Droit",
      telParentOu: "Oui",
    },
    {
      prenom: "Moussa",
      nom: "Faye",
      classe: "1re S2",
      filiereVisee: "Médecine",
      telParentOu: "Oui",
    },
    {
      prenom: "Seynabou",
      nom: "Diouf",
      classe: "Terminale S1",
      filiereVisee: "Ingénierie",
      telParentOu: "Oui",
    },
  ],
  tds: [{ col: "Ibrahima" }, { col: "Ba" }, { col: "2nde C" }],
  tds2: [{ err: "Non renseignée" }, { err: "Manquante" }, { err: "Comptée sans nom" }],
  tds3: [
    { col: "Fatou" },
    { col: "Guèye" },
    { col: "1re S2" },
    { col: "Pharmacie" },
    { col: "Oui" },
  ],
  lignes2: [
    { n: "Prêts à importer", classeP: "m-s m-ok", s: "211" },
    { n: "Sans autorisation, comptés sans nom", classeP: "m-s m-alerte", s: "1" },
    { n: "Doublons ignorés", classeP: "m-s m-doux", s: "0" },
  ],
} as const;
