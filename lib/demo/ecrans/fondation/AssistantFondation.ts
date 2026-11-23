// Données de démonstration de l'écran AssistantFondation (maquette design/maquettes/AssistantFondation.dc.html).
export const AssistantFondation = {
  liens: [
    { courant: "true", lien: "Étudiants émargés à l'UGB" },
    { courant: undefined, lien: "Intervenants libres le 4 déc." },
    { courant: undefined, lien: "Demandes en retard" },
    { courant: undefined, lien: "Note moyenne par thème" },
  ],
  elements: [
    { titre: "Baïla Diallo", texte: ", juriste, 8 km" },
    { titre: "Mame Diarra Fall", texte: ", sage-femme, 14 km" },
    { titre: "Ousmane Sy", texte: ", pharmacien, 19 km, à confirmer" },
  ],
  boutons: [
    { bouton: "Quelles demandes dépassent 72 h\u00a0?" },
    { bouton: "Prochaine session de Baïla Diallo" },
    { bouton: "Taux de présence par université" },
    { bouton: "Qui n'a pas encore déposé de support\u00a0?" },
  ],
} as const;
