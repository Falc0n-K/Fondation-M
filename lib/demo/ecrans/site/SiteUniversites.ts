// Données de démonstration de l'écran SiteUniversites (maquette design/maquettes/SiteUniversites.dc.html).
export const SiteUniversites = {
  cards: [
    {
      h3: "Des professionnels de confiance",
      p: "Chaque tisseur de destins est rencontré par la Fondation et signe une charte avant d'intervenir.",
    },
    {
      h3: "Une réponse sous 48 à 72 h",
      p: "Vous exprimez un besoin, la Fondation s'occupe de tout et vous tient informé.",
    },
    {
      h3: "Un bilan après chaque session",
      p: "Présence, avis anonymes des étudiants, synthèse prête à partager avec votre direction.",
    },
  ],
  threads: [
    { titre: "1", titre2: "Vous créez votre compte", texte: "La Fondation le valide sous 48 h." },
    { titre: "2", titre2: "Vous exprimez un besoin", texte: "Un thème, une promotion, une date, un format." },
    {
      titre: "3",
      titre2: "La rencontre a lieu",
      texte: "Un QR code permet de noter la présence et de recueillir les avis.",
    },
    {
      titre: "4",
      titre2: "Vous recevez le bilan",
      texte: "Pour votre direction, vos enseignants et vos partenaires.",
    },
  ],
  detailss: [
    {
      open: true,
      summary: "Combien cela coûte-t-il\u00a0?",
      texte:
        "Le pilote est gratuit pour les universités. Les conditions suivantes seront communiquées par la Fondation.",
    },
    {
      open: false,
      summary: "Qui choisit l'intervenant\u00a0?",
      texte: "Vous pouvez en proposer un depuis le catalogue ou laisser la Fondation choisir.",
    },
    {
      open: false,
      summary: "Les étudiants ont-ils besoin d'un compte\u00a0?",
      texte: "Non. Ils scannent un QR code en fin de session pour donner leur avis, de façon anonyme.",
    },
    {
      open: false,
      summary: "Comment prouver que je représente l'université\u00a0?",
      texte: "La Fondation vérifie votre rôle avant d'activer le compte.",
    },
  ],
} as const;
