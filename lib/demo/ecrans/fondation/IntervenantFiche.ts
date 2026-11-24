// Données de démonstration de l'écran IntervenantFiche (maquette design/maquettes/IntervenantFiche.dc.html).
export const IntervenantFiche = {
  labs: [
    { classe: "m-lab", lab: "Présentation" },
    {
      classe: undefined,
      lab: "Pharmacienne depuis 8 ans, j'ai ouvert ma propre officine en 2021. Je veux montrer aux étudiants qu'on peut allier santé et entrepreneuriat, et parler des débouchés hors de l'hôpital.",
    },
    { classe: "m-lab", lab: "Secteur d\\'activité" },
  ],
  tags: [{ tag: "Pharmacie" }, { tag: "Entrepreneuriat" }, { tag: "Métiers de la santé" }],
  tags2: [{ tag: "Conférence" }, { tag: "Atelier en petit groupe" }, { tag: "Panel" }],
  elements: [
    { titre: "Pharmacie Ba, Thiès", detail: "Fondatrice, depuis 2021" },
    { titre: "Pharmacie du Plateau, Dakar", detail: "Pharmacienne adjointe, 2016 à 2021" },
    { titre: "Université Cheikh Anta Diop", detail: "Doctorat en pharmacie, 2016" },
  ],
  checks: [
    { checked: true, texte: "Identité vérifiée" },
    { checked: true, texte: "Expérience confirmée" },
    { checked: false, texte: "Entretien avec la Fondation" },
    { checked: false, texte: "Charte de l'intervenant signée" },
  ],
  labs2: [
    { classe: "m-lab", lab: "Disponibilités" },
    { classe: undefined, lab: "Mercredi et samedi, plutôt le matin" },
    { classe: "m-aide", lab: "Peut se déplacer à Thiès, Dakar et Saint-Louis." },
  ],
} as const;
