// Données de démonstration de l'écran NotifUniv (maquette design/maquettes/NotifUniv.dc.html).
export const NotifUniv = {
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
