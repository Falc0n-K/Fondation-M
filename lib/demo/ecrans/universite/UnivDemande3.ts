// Données de démonstration de l'écran UnivDemande3 (maquette design/maquettes/UnivDemande3.dc.html).
export const UnivDemande3 = {
  elements: [
    { dE: "fait", texte: "Votre université", courant: undefined },
    { dE: "fait", texte: "Le besoin", courant: undefined },
    { dE: "cours", texte: "L'intervenant", courant: "step" },
    { dE: undefined, texte: "Envoi", courant: undefined },
  ],
  elements2: [
    { texte: "La Fondation étudie votre demande." },
    { texte: "Elle vous propose un intervenant adapté." },
    { texte: "Vous confirmez, la session est planifiée." },
  ],
} as const;
