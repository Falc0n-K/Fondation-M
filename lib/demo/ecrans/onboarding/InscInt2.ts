// Données de démonstration de l'écran InscInt2 (maquette design/maquettes/InscInt2.dc.html).
export const InscInt2 = {
  elements: [
    { dE: "fait", texte: "Compte" },
    { dE: "cours", texte: "Parcours" },
    { dE: "avenir", texte: "Engagement" },
    { dE: "avenir", texte: "Validation" },
    { dE: "avenir", texte: "Premiers pas" },
  ],
  choix: [
    { libelle: "Santé", checked: false },
    { libelle: "Numérique", checked: false },
    { libelle: "Entrepreneuriat", checked: false },
    { libelle: "Droit", checked: true },
    { libelle: "Insertion", checked: true },
    { libelle: "Finance", checked: false },
    { libelle: "Arts et culture", checked: false },
    { libelle: "Agriculture", checked: false },
  ],
} as const;
