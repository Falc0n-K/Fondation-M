// Données de démonstration de l'écran Demande (maquette design/maquettes/Demande.dc.html).
export const Demande = {
  elements: [
    { dE: "fait", texte: "Votre université", courant: undefined },
    { dE: "cours", texte: "Le besoin", courant: "step" },
    { dE: undefined, texte: "L'intervenant", courant: undefined },
    { dE: undefined, texte: "Envoi", courant: undefined },
  ],
  champs: [
    {
      style: { flex: "1 1 160px" },
      for: "nb",
      libelle: "Nombre de places",
      id: "nb",
      inputmode: "numeric",
      valeur: "40",
      type: undefined,
    },
    {
      style: { flex: "1 1 180px" },
      for: "date",
      libelle: "Date souhaitée",
      id: "date",
      inputmode: undefined,
      valeur: "2026-12-04",
      type: "date",
    },
    {
      style: { flex: "1 1 140px" },
      for: "heure",
      libelle: "Heure",
      id: "heure",
      inputmode: undefined,
      valeur: "14:00",
      type: "time",
    },
  ],
  elements2: [
    { texte: "La Fondation étudie votre demande." },
    { texte: "Elle vous propose un intervenant adapté." },
    { texte: "Vous confirmez, la session est planifiée." },
  ],
} as const;
