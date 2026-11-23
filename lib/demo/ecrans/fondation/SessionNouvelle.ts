// Données de démonstration de l'écran SessionNouvelle (maquette design/maquettes/SessionNouvelle.dc.html).
export const SessionNouvelle = {
  champs: [
    { libelle: "Date", valeur: "Vendredi 4 décembre 2026" },
    { libelle: "Début", valeur: "15:00" },
    { libelle: "Fin", valeur: "17:00" },
  ],
  switchs: [
    {
      texte: "Créer un lien public de la session",
      detail: "Le référent le partage avant le jour J. Détails, support et questions à l'avance.",
    },
    { texte: "Autoriser le support de l'intervenant", detail: "Visible deux jours avant la session." },
    { texte: "Inscription préalable des étudiants", detail: "Pour comparer les inscrits et les présents." },
    {
      texte: "Émargement sur place par QR code",
      detail: "Les chiffres de présence réels alimentent l'impact.",
    },
  ],
  labs: [
    { classe: "m-lab", lab: "Qui sera prévenu", style: undefined },
    { classe: undefined, lab: "Moussa Sarr, référent UGB", style: undefined },
    { classe: undefined, lab: "Mame Diarra Fall, intervenante", style: undefined },
    {
      classe: undefined,
      lab: "Les étudiants, quand le référent partage le lien.",
      style: { color: "var(--ink2)" },
    },
  ],
} as const;
