// Données de démonstration de l'écran IntPartager (maquette design/maquettes/IntPartager.dc.html).
export const IntPartager = {
  choix: [
    {
      checked: true,
      styleI: { background: "linear-gradient(160deg,#23003f,#c9400c)" },
      titre: "Mes chiffres",
      detail: "Jeunes inspirés, rencontres, note",
    },
    {
      checked: false,
      styleI: { background: "linear-gradient(160deg,#c9400c,#fffdb4)" },
      titre: "Une parole d'étudiant",
      detail: "Un avis anonyme, avec accord",
    },
    {
      checked: false,
      styleI: { background: "linear-gradient(160deg,#f7f5f2,#bcacce)" },
      titre: "Merci",
      detail: "Remercier l'université et la Fondation",
    },
  ],
  boutons: [
    { presse: "true", bouton: "Carré · LinkedIn, Instagram, Facebook" },
    { presse: undefined, bouton: "Story · 9:16" },
    { presse: undefined, bouton: "Statut WhatsApp" },
  ],
  boutons2: [
    { presse: "true", bouton: "Cette année" },
    { presse: undefined, bouton: "Ce trimestre" },
    { presse: undefined, bouton: "Depuis le début" },
  ],
  spans: [
    { titre: "7", texte: "rencontres" },
    { titre: "4,8/5", texte: "note des étudiants" },
    { titre: "14 h", texte: "données" },
  ],
  btns: [{ btn: "LinkedIn" }, { btn: "Facebook" }, { btn: "WhatsApp" }, { btn: "X" }],
} as const;
