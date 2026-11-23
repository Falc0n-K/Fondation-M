// Données de démonstration de l'écran IntSupport (maquette design/maquettes/IntSupport.dc.html).
export const IntSupport = {
  lignes: [
    { n: "Comment négocier son premier salaire\u00a0?", s: "9 fois" },
    { n: "Travailler pendant un stage\u00a0?", s: "4 fois" },
    { n: "Rebondir après un échec\u00a0?", s: "3 fois" },
  ],
  labs: [
    { classe: "m-lab", lab: "Le jour J", style: undefined },
    { classe: undefined, lab: "Amphi A, campus de Sanar", style: undefined },
    { classe: undefined, lab: "Arrivée conseillée à 14 h 45", style: undefined },
    {
      classe: undefined,
      lab: "Contact sur place : Moussa Sarr, via la Fondation",
      style: { color: "var(--ink2)" },
    },
  ],
} as const;
