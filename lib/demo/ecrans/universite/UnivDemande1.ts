// Données de démonstration de l'écran UnivDemande1 (maquette design/maquettes/UnivDemande1.dc.html).
export const UnivDemande1 = {
  elements: [
    { dE: "cours", courant: "step", texte: "Votre université" },
    { dE: undefined, courant: undefined, texte: "Le besoin" },
    { dE: undefined, courant: undefined, texte: "L'intervenant" },
    { dE: undefined, courant: undefined, texte: "Envoi" },
  ],
  elements2: [
    { texte: "La Fondation étudie votre demande." },
    { texte: "Elle vous propose un intervenant adapté." },
    { texte: "Vous confirmez, la session est planifiée." },
  ],
} as const;
