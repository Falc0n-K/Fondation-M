// Données de démonstration de l'écran NotifInt (maquette design/maquettes/NotifInt.dc.html).
export const NotifInt = {
  boutons: [
    { presse: "true", bouton: "Tout" },
    { presse: undefined, bouton: "Non lues" },
    { presse: undefined, bouton: "Demandes" },
    { presse: undefined, bouton: "Sessions" },
    { presse: undefined, bouton: "Avis" },
    { presse: undefined, bouton: "Comptes" },
  ],
  switchs: [
    { texte: "Dans la plateforme", checked: true },
    { texte: "Par e-mail", checked: true },
    { texte: "Par SMS", checked: false },
  ],
} as const;
