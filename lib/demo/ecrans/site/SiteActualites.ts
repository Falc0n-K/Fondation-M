// Données de démonstration de l'écran SiteActualites (maquette design/maquettes/SiteActualites.dc.html).
export const SiteActualites = {
  chips: [
    { courant: "true", chip: "Tous" },
    { courant: undefined, chip: "Récits" },
    { courant: undefined, chip: "Portraits" },
    { courant: undefined, chip: "Annonces" },
    { courant: undefined, chip: "Résultats" },
  ],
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
  newss2: [
    {
      libelle: "professionnel devant un ordinateur",
      alt: "professionnel devant un ordinateur",
      lab: "professionnel devant un ordinateur",
      cat: "Appel",
      lien: "Nous cherchons des tisseurs dans le numérique",
      date: "14 octobre 2026",
    },
    {
      libelle: "équipe en réunion",
      alt: "équipe en réunion",
      lab: "équipe en réunion",
      cat: "Coulisses",
      lien: "Une journée avec l'équipe de la Fondation",
      date: "6 octobre 2026",
    },
    {
      libelle: "partenariat",
      alt: "partenariat",
      lab: "partenariat",
      cat: "Annonce",
      lien: "De nouveaux partenaires rejoignent le tissage",
      date: "30 septembre 2026",
    },
  ],
  chips2: [
    { chip: "Précédente", courant: undefined },
    { chip: "1", courant: "true" },
    { chip: "2", courant: undefined },
    { chip: "Suivante", courant: undefined },
  ],
} as const;
