// Données de démonstration de l'écran SiteAccueil (maquette design/maquettes/SiteAccueil.dc.html).
export const SiteAccueil = {
  eyebrows: [
    { classe: "s-eyebrow", eyebrow: "Pourquoi nous existons" },
    {
      classe: "s-manif",
      eyebrow:
        "Trop de jeunes choisissent leur avenir sans avoir jamais rencontré quelqu'un qui exerce le métier dont ils rêvent. Ils avancent seuls, avec des questions que personne n'entend.",
    },
    {
      classe: "s-lead",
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
    { titre: "1 840", texte: "jeunes ont rencontré un professionnel" },
    { titre: "42", texte: "sessions dans 5 universités" },
    { titre: "38", texte: "tisseurs de destin engagés" },
    { titre: "9 / 10", texte: "étudiants se disent plus sûrs de leur choix" },
  ],
  ways: [
    {
      photo: "/images/photos/foule2.jpg",
      alt: "Des centaines d'étudiants réunis lors d'une cérémonie",
      styleImg: { objectPosition: "center 45%" },
      cat: "Universités",
      h3: "Vous accompagnez des étudiants",
      p: "Offrez-leur des rencontres que les cours ne permettent pas, sans aucune logistique à gérer.",
      lien: "/universites",
      btn: "Inscrire mon université",
    },
    {
      photo: "/images/photos/mer2.jpg",
      alt: "Un professionnel échange avec un groupe d'étudiants au bord de la mer",
      styleImg: { objectPosition: "center 60%" },
      cat: "Professionnels",
      h3: "Vous exercez un métier",
      p: "Racontez votre parcours, vos réussites comme vos détours. C'est exactement ce dont ils ont besoin.",
      lien: "/devenir-tisseur",
      btn: "Devenir tisseur de destin",
    },
    {
      photo: "/images/photos/remise.jpg",
      alt: "Une remise de cadeau lors d'une cérémonie",
      styleImg: { objectPosition: "center 40%" },
      cat: "Partenaires",
      h3: "Vous voulez soutenir",
      p: "Financez des sessions et suivez leur impact depuis votre espace partenaire.",
      lien: "/soutenir",
      btn: "Soutenir la Fondation",
    },
  ],
  newss: [
    {
      photo: "/images/photos/mer2.jpg",
      alt: "Un intervenant face à des étudiants au bord de la mer",
      styleImg: { objectPosition: "center 60%" },
      cat: "Récit",
      lien: "Au bord de la mer, une classe pas comme les autres",
      date: "12 novembre 2026",
    },
    {
      photo: "/images/photos/foule1.jpg",
      alt: "Étudiants réunis lors d'une cérémonie",
      styleImg: { objectPosition: "center" },
      cat: "Annonce",
      lien: "Les tisseurs de destin arrivent dans cinq universités",
      date: "5 novembre 2026",
    },
    {
      photo: "/images/photos/portrait.jpg",
      alt: "Portrait d'une diplômée souriante",
      styleImg: { objectPosition: "center 25%" },
      cat: "Portrait",
      lien: "Ce que les étudiants nous ont appris cette année",
      date: "28 octobre 2026",
    },
  ],
  spans: [
    { texte: "[Logo Groupe ISM]" },
    { texte: "[Logo université 1]" },
    { texte: "[Logo université 2]" },
    { texte: "[Logo université 3]" },
    { texte: "[Logo partenaire]" },
  ],
} as const;
