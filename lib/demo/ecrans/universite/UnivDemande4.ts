// Données de démonstration de l'écran UnivDemande4 (maquette design/maquettes/UnivDemande4.dc.html).
export const UnivDemande4 = {
  elements: [
    { dE: "fait", texte: "Votre université", courant: undefined },
    { dE: "fait", texte: "Le besoin", courant: undefined },
    { dE: "fait", texte: "L'intervenant", courant: undefined },
    { dE: "cours", texte: "Envoi", courant: "step" },
  ],
  elements2: [
    { texte: "La Fondation étudie votre demande." },
    { texte: "Elle vous propose un intervenant adapté." },
    { texte: "Vous confirmez, la session est planifiée." },
  ],
} as const;
