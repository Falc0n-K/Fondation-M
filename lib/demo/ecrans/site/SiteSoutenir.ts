// Données de démonstration de l'écran SiteSoutenir (maquette design/maquettes/SiteSoutenir.dc.html).
export const SiteSoutenir = {
  ways: [
    {
      photo: "/images/photos/foule1.jpg",
      alt: "Étudiants réunis lors d'une cérémonie",
      styleImg: { objectPosition: "center" },
      cat: "Financer",
      h3: "Financer des sessions",
      p: "Prenez en charge des rencontres dans l'université de votre choix et suivez chacune d'elles.",
      lien: "/contact",
      btn: "En parler",
    },
    {
      photo: "/images/photos/mer3.jpg",
      alt: "Un intervenant face à des étudiants au bord de la mer",
      styleImg: { objectPosition: "center 60%" },
      cat: "Parrainer",
      h3: "Parrainer une université",
      p: "Accompagnez une promotion entière sur une année, de la première rencontre au bilan.",
      lien: "/contact",
      btn: "En parler",
    },
    {
      photo: "/images/photos/etu_homme.jpg",
      alt: "Portrait d'un étudiant diplômé",
      styleImg: { objectPosition: "center 30%" },
      cat: "Mobiliser",
      h3: "Mobiliser vos équipes",
      p: "Vos collaborateurs deviennent tisseurs de destins et partagent leur métier avec les étudiants.",
      lien: "/devenir-tisseur",
      btn: "Voir comment",
    },
  ],
} as const;
