// Données de démonstration de l'écran IntProposer (maquette design/maquettes/IntProposer.dc.html).
export const IntProposer = {
  radios: [
    { radio: "Conférence", checked: false },
    { radio: "Atelier", checked: true },
    { radio: "Panel", checked: false },
  ],
  elements: [
    { texte: "La Fondation étudie votre proposition." },
    { texte: "Elle la présente à l'université." },
    { texte: "Vous recevez la date confirmée." },
  ],
} as const;
