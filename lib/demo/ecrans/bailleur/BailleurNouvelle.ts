// Données de démonstration de l'écran BailleurNouvelle (maquette design/maquettes/BailleurNouvelle.dc.html).
export const BailleurNouvelle = {
  choices: [
    {
      checked: true,
      titre: "L'usage des fonds",
      texte: "Détail des dépenses d'un programme ou d'une période.",
    },
    { checked: false, titre: "Financer un programme", texte: "Un nouveau thème, une université, une durée." },
    { checked: false, titre: "Une visite de terrain", texte: "Assister à une session dans une université." },
  ],
} as const;
