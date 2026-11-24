// Données de démonstration de l'écran FondationBailleurs (maquette design/maquettes/FondationBailleurs.dc.html).
export const FondationBailleurs = {
  lignes: [
    {
      classeAv: "m-av  ",
      bailleur: "FT",
      bailleur2: "Fonds Teranga",
      demande: "Financer un nouveau programme",
      recue: "Hier",
      classeSt: "m-st m-alerte",
      statut: "Sous 48 h",
      action: "Traiter",
    },
    {
      classeAv: "m-av  ",
      bailleur: "FT",
      bailleur2: "Fonds Teranga",
      demande: "Visite de terrain, UGB",
      recue: "Il y a 3 j",
      classeSt: "m-st m-doux",
      statut: "En cours",
      action: "Ouvrir",
    },
    {
      classeAv: "m-av m-av--j ",
      bailleur: "ES",
      bailleur2: "Entreprise partenaire",
      demande: "Usage des fonds du T3",
      recue: "Il y a 8 j",
      classeSt: "m-st m-ok",
      statut: "Répondue",
      action: "Ouvrir",
    },
  ],
} as const;
