// Données de démonstration de l'écran IntProfil (maquette design/maquettes/IntProfil.dc.html).
export const IntProfil = {
  tags: [{ tag: "Droit" }, { tag: "Insertion" }, { tag: "Premiers contrats" }],
  boutons: [
    { presse: "false", bouton: "Lun" },
    { presse: "true", bouton: "Mer" },
    { presse: "false", bouton: "Jeu" },
    { presse: "true", bouton: "Sam" },
  ],
  switchs: [
    { texte: "Recevoir les propositions par e-mail", checked: true },
    { texte: "Visible dans le catalogue", checked: true },
    { texte: "Je fais une pause", checked: false },
  ],
  labs: [
    { classe: "m-lab", lab: "Coordonnées" },
    { classe: "m-aide", lab: "Connues de la Fondation seule." },
    { classe: undefined, lab: "[e-mail]" },
    { classe: undefined, lab: "[téléphone]" },
  ],
} as const;
