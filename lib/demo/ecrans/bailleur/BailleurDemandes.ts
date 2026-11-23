// Données de démonstration de l'écran BailleurDemandes (maquette design/maquettes/BailleurDemandes.dc.html).
export const BailleurDemandes = {
  lignes: [
    {
      classeAv: "m-av  ",
      av: "UF",
      n: "Usage des fonds du T3",
      t: "Détail des dépenses logistiques",
      classeP: "m-s m-ok",
      s: "Répondue",
      btn: "Voir",
    },
    {
      classeAv: "m-av m-av--t ",
      av: "VT",
      n: "Visite de terrain",
      t: "Session du 4 décembre à l'UGB",
      classeP: "m-s m-doux",
      s: "En cours",
      btn: "Suivre",
    },
    {
      classeAv: "m-av m-av--j ",
      av: "FN",
      n: "Financer un nouveau programme",
      t: "Entrepreneuriat féminin 2027",
      classeP: "m-s m-alerte",
      s: "Nouvelle",
      btn: "Voir",
    },
  ],
} as const;
