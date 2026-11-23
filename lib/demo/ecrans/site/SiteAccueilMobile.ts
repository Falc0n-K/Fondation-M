// Données de démonstration de la version mobile (maquette design/maquettes/SiteAccueilMobile.dc.html).
export const SiteAccueilMobile = {
  eyebrows: [
    { classe: "s-eyebrow", eyebrow: "Pourquoi nous existons" },
    {
      classe: "s-manif",
      eyebrow:
        "Trop de jeunes choisissent leur avenir sans avoir jamais rencontré quelqu'un qui exerce le métier dont ils rêvent.",
    },
    {
      classe: "s-p",
      eyebrow:
        "Nous croyons qu'un destin se tisse à plusieurs mains : celles du jeune, de sa famille, de ses enseignants, et de ces professionnels qui ont un jour été à sa place.",
    },
  ],
  threads: [
    {
      titre: "1",
      titre2: "Le fil de la connaissance de soi",
      texte: "Mettre des mots sur sa personnalité, ses forces, ce qui donne envie de se lever le matin.",
    },
    {
      titre: "2",
      titre2: "Le fil de la rencontre",
      texte:
        "Des professionnels racontent leur métier tel qu'il est, avec ses joies, ses doutes et ses détours.",
    },
    {
      titre: "3",
      titre2: "Le fil de l'action",
      texte:
        "Repartir avec une prochaine étape concrète : une filière à explorer, un stage à chercher, un contact à suivre.",
    },
  ],
  stats: [
    { titre: "1 840", texte: "jeunes rencontrés" },
    { titre: "42", texte: "sessions" },
    { titre: "38", texte: "tisseurs engagés" },
    { titre: "9/10", texte: "plus sûrs de leur choix" },
  ],
  cards: [
    {
      cat: "Universités",
      h3: "Vous accompagnez des étudiants",
      lien: "/universites",
      more: "Inscrire mon université",
    },
    {
      cat: "Professionnels",
      h3: "Vous exercez un métier",
      lien: "/devenir-tisseur",
      more: "Devenir tisseur de destin",
    },
    { cat: "Partenaires", h3: "Vous voulez soutenir", lien: "/soutenir", more: "Soutenir la Fondation" },
  ],
} as const;
