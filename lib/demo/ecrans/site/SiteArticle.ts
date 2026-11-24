// Données de démonstration de l'écran SiteArticle (maquette design/maquettes/SiteArticle.dc.html).
export const SiteArticle = {
  ps: [
    {
      texte:
        "À la fin de la rencontre, chaque étudiant a noté une action concrète : contacter une entreprise, se renseigner sur une filière, demander un stage. Puis ils ont scanné un QR code pour donner leur avis, de façon anonyme. Ces retours aident la Fondation à améliorer chaque session.",
      classe: undefined,
    },
    {
      texte:
        "Quand le soleil a commencé à baisser, personne ne semblait pressé de partir. Les conversations ont continué, par petits groupes, au bord de l'eau.",
      classe: undefined,
    },
    { texte: "Récit d'exemple, à remplacer par un vrai compte rendu de session.", classe: "s-note" },
  ],
  chips: [{ chip: "LinkedIn" }, { chip: "Facebook" }, { chip: "WhatsApp" }],
  newss: [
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
    {
      photo: "/images/photos/etu_homme.jpg",
      alt: "Portrait d'un étudiant diplômé",
      styleImg: { objectPosition: "center 30%" },
      cat: "Résultats",
      lien: "Neuf étudiants sur dix plus sûrs de leur choix",
      date: "20 octobre 2026",
    },
  ],
} as const;
