// Données de démonstration de l'écran InscInt3 (maquette design/maquettes/InscInt3.dc.html).
export const InscInt3 = {
  elements: [
    { dE: "fait", texte: "Compte" },
    { dE: "fait", texte: "Parcours" },
    { dE: "cours", texte: "Engagement" },
    { dE: "avenir", texte: "Validation" },
    { dE: "avenir", texte: "Premiers pas" },
  ],
  choix: [
    { libelle: "Lun", checked: false },
    { libelle: "Mar", checked: false },
    { libelle: "Mer", checked: true },
    { libelle: "Jeu", checked: false },
    { libelle: "Ven", checked: false },
    { libelle: "Sam", checked: true },
  ],
  elements2: [
    { texte: "Je passe par la Fondation pour tout échange." },
    { texte: "Je ne donne pas mes coordonnées aux étudiants." },
    { texte: "Je respecte le programme convenu et j'interviens bénévolement." },
  ],
} as const;
