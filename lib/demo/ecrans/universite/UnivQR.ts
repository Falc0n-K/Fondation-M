// Données de démonstration de l'écran UnivQR (maquette design/maquettes/UnivQR.dc.html).
export const UnivQR = {
  boutons: [
    { selected: "false", bouton: "Détails" },
    { selected: "false", bouton: "Présence" },
    { selected: "true", bouton: "Évaluation" },
  ],
  labs: [
    { classe: "m-lab", lab: "Avis reçus" },
    { classe: "m-big", lab: "23" },
    { classe: "m-evol", lab: "Sur 41 présents" },
  ],
} as const;
