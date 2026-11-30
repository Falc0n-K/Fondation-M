// Données de démonstration de l'écran SiteIntervenant (maquette design/maquettes/SiteIntervenant.dc.html).
export const SiteIntervenant = {
  cards: [
    {
      stroke: "#c9400c",
      h3: "Le plaisir de transmettre",
      p: "Voir dans un regard qu'une idée vient de naître, grâce à ce que vous avez raconté.",
    },
    {
      stroke: "#23003f",
      h3: "Un lien avec la jeunesse",
      p: "Leurs questions bousculent, inspirent et donnent un autre regard sur son propre métier.",
    },
    {
      stroke: "#bcacce",
      h3: "Un cadre simple et sûr",
      p: "La Fondation organise tout. Vous venez, vous partagez, vous repartez.",
    },
  ],
  threads: [
    { titre: "1", titre2: "Vous candidatez", texte: "Dix minutes en ligne, en une seule page." },
    { titre: "2", titre2: "La Fondation vous rencontre", texte: "Un court échange et la charte du tisseur." },
    {
      titre: "3",
      titre2: "Vous recevez des propositions",
      texte: "Vous acceptez celles qui vous conviennent, à votre rythme.",
    },
    {
      titre: "4",
      titre2: "Vous intervenez",
      texte: "Vous pouvez déposer un support avant la session. Le jour J, tout est prêt.",
    },
  ],
  detailss: [
    {
      open: true,
      summary: "Combien de temps faut-il donner\u00a0?",
      texte: "Une à deux sessions par trimestre suffisent. Vous choisissez votre rythme.",
    },
    {
      open: false,
      summary: "Suis-je rémunéré\u00a0?",
      texte: "L'engagement est bénévole. Les frais de déplacement sont à préciser par la Fondation.",
    },
    {
      open: false,
      summary: "Dois-je donner mes coordonnées aux étudiants\u00a0?",
      texte: "Non. La Fondation reste l'intermédiaire, pour votre tranquillité et celle des étudiants.",
    },
    {
      open: false,
      summary: "Qui peut devenir tisseur de destins\u00a0?",
      texte: "Tout professionnel avec quelques années d'expérience et l'envie sincère de transmettre.",
    },
  ],
} as const;
