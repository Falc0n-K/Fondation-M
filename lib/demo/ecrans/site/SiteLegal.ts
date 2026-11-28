// Sommaire de la page légale (maquette design/maquettes/SiteLegal.dc.html, réécrite en trois sections).
// Chaque entrée porte l'ancre de sa section : le sommaire et les titres restent liés.
export const SiteLegal = {
  liens: [
    {
      lien: "Mentions légales",
      id: "mentions-legales",
      sous: [
        { lien: "Éditeur du site", id: "editeur" },
        { lien: "Hébergement", id: "hebergement" },
        { lien: "Photos et contenus", id: "contenus" },
      ],
    },
    {
      lien: "Politique de confidentialité",
      id: "confidentialite",
      sous: [
        { lien: "Données collectées", id: "donnees-collectees" },
        { lien: "Élèves mineurs", id: "mineurs" },
        { lien: "Avis des jeunes", id: "avis" },
        { lien: "Qui voit quoi", id: "acces" },
        { lien: "Durées de conservation", id: "conservation" },
        { lien: "Vos droits", id: "droits" },
      ],
    },
    {
      lien: "Cookies",
      id: "cookies",
      sous: [],
    },
  ],
} as const;
