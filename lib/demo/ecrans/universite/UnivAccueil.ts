// Données de démonstration de l'écran UnivAccueil (maquette design/maquettes/UnivAccueil.dc.html).
export const UnivAccueil = {
  labs: [
    { classe: "m-lab", lab: "Sessions cette année" },
    { classe: "m-big", lab: "6" },
    { classe: "m-evol", lab: "Dont 2 ce mois-ci" },
  ],
  labs2: [
    { classe: "m-lab", lab: "Étudiants présents (émargés)" },
    { classe: "m-big", lab: "371" },
    { classe: "m-evol", lab: "Note moyenne 4,6 sur 5" },
  ],
  lignes: [
    {
      classeAv: "m-av  ",
      av: "MS",
      n: "Métiers de la santé",
      t: "4 déc., 15 h",
      classeP: "m-s m-doux",
      s: "La Fondation choisit",
      btn: "Suivre",
    },
    {
      classeAv: "m-av m-av--t ",
      av: "DR",
      n: "Droit et insertion",
      t: "2 déc., 15 h",
      classeP: "m-s m-ok",
      s: "Confirmée",
      btn: "Voir",
    },
    {
      classeAv: "m-av m-av--j ",
      av: "CV",
      n: "Atelier CV",
      t: "Janvier",
      classeP: "m-s m-alerte",
      s: "À confirmer",
      btn: "Répondre",
    },
  ],
} as const;
