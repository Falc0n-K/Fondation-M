// Données de démonstration de l'écran BailleurAccueil (maquette design/maquettes/BailleurAccueil.dc.html).
export const BailleurAccueil = {
  labs: [
    { classe: "m-lab", lab: "Jeunes touchés" },
    { classe: "m-big", lab: "1 120" },
    { classe: "m-evol", lab: "Grâce à vos programmes" },
  ],
  labs2: [
    { classe: "m-lab", lab: "Sessions financées" },
    { classe: "m-big", lab: "26" },
    { classe: "m-evol", lab: "Dans 4 universités" },
  ],
  labs3: [
    { classe: "m-lab", lab: "Note des étudiants" },
    { classe: "m-big", lab: "4,7" },
    { classe: "m-evol", lab: "380 avis anonymes" },
  ],
  lignes: [
    {
      n: "Santé et orientation",
      classeP: "m-s m-ok",
      s: "En cours",
      lien: "/bailleur/programmes",
      btn: "Voir",
    },
    {
      n: "Numérique pour tous",
      classeP: "m-s m-ok",
      s: "En cours",
      lien: "/bailleur/programmes",
      btn: "Voir",
    },
    { n: "Insertion 2025", classeP: "m-s m-doux", s: "Terminé", lien: "/bailleur/rapports", btn: "Rapport" },
  ],
} as const;
