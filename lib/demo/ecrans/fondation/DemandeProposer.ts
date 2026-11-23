// Données de démonstration de l'écran DemandeProposer (maquette design/maquettes/DemandeProposer.dc.html).
export const DemandeProposer = {
  boutons: [
    { presse: "true", bouton: "Santé" },
    { presse: undefined, bouton: "Insertion" },
    { presse: undefined, bouton: "Droit" },
    { presse: "true", bouton: "Libre le 4 déc." },
  ],
  cards: [
    {
      courant: "true",
      photo: "/images/intervenants/baila.jpg",
      alt: "Baïla Diallo",
      n: "1",
      titre: "Baïla Diallo",
      detail: "Juriste en droit social, Saint-Louis",
      detail2: "Droit · Insertion · Libre le 4 déc.",
      km: "8",
    },
    {
      courant: undefined,
      photo: "/images/intervenants/mame.jpg",
      alt: "Mame Diarra Fall",
      n: "2",
      titre: "Mame Diarra Fall",
      detail: "Sage-femme, Rao",
      detail2: "Santé · Libre le 4 déc.",
      km: "14",
    },
    {
      courant: undefined,
      photo: "/images/intervenants/ousmane.jpg",
      alt: "Ousmane Sy",
      n: "3",
      titre: "Ousmane Sy",
      detail: "Pharmacien, Gandiol",
      detail2: "Santé · Entrepreneuriat · À confirmer",
      km: "19",
    },
    {
      courant: undefined,
      photo: "/images/intervenants/khady.jpg",
      alt: "Khady Ba",
      n: "4",
      titre: "Khady Ba",
      detail: "Pharmacienne d'officine, Ross Béthio",
      detail2: "Santé · Libre le 5 déc.",
      km: "31",
    },
  ],
  spans: [
    {
      styleI: { background: "#fffdb4", border: "2px solid #23003f", borderRadius: "4px" },
      texte: "Campus demandeur",
    },
    { styleI: { background: "#c9400c" }, texte: "Profil sélectionné" },
    { styleI: { background: "#23003f" }, texte: "Autres tisseurs disponibles" },
  ],
} as const;
