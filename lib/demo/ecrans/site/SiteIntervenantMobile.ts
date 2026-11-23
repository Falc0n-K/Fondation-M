// Données de démonstration de la version mobile (maquette design/maquettes/SiteIntervenantMobile.dc.html).
export const SiteIntervenantMobile = {
  threads: [
    { titre: "1", titre2: "Vous candidatez", texte: "Dix minutes en ligne." },
    { titre: "2", titre2: "La Fondation vous rencontre", texte: "Un court échange et la charte." },
    { titre: "3", titre2: "Vous recevez des propositions", texte: "À votre rythme." },
    { titre: "4", titre2: "Vous intervenez", texte: "La Fondation gère le reste." },
  ],
  detailss: [
    { open: true, summary: "Combien de temps faut-il donner ?", texte: "Une à deux sessions par trimestre." },
    { open: false, summary: "Suis-je rémunéré ?", texte: "L'engagement est bénévole." },
    {
      open: false,
      summary: "Mes coordonnées sont-elles partagées ?",
      texte: "Non, la Fondation reste l'intermédiaire.",
    },
  ],
} as const;
