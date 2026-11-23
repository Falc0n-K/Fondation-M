// Données de démonstration de l'écran AssistantUniv (maquette design/maquettes/AssistantUniv.dc.html).
export const AssistantUniv = {
  liens: [
    { courant: "true", lien: "Ma prochaine session" },
    { courant: undefined, lien: "Partager le lien aux étudiants" },
    { courant: undefined, lien: "Bilan de droit et insertion" },
  ],
  boutons: [
    { bouton: "Combien d'étudiants étaient présents en novembre\u00a0?" },
    { bouton: "Où en est ma demande du 4 décembre\u00a0?" },
    { bouton: "Télécharger le bilan du trimestre" },
  ],
} as const;
