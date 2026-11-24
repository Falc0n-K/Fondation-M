// Données de démonstration de l'écran EcoleReserver2 (maquette design/maquettes/EcoleReserver2.dc.html).
export const EcoleReserver2 = {
  boutons: [
    { bouton: "Un élève", presse: undefined },
    { bouton: "Un groupe", presse: "true" },
    { bouton: "Une classe entière", presse: undefined },
  ],
  tags: [{ tag: "Moussa Faye" }, { tag: "Fatou Guèye" }, { tag: "Awa Ndiaye" }, { tag: "et 29 autres" }],
  elements: [
    { dE: "cours", titre: "La Fondation étudie votre demande", detail: "Réponse sous 48 à 72 h" },
    { dE: undefined, titre: "Elle sollicite Baïla Diallo", detail: "Ou vous propose un autre tisseur" },
    { dE: undefined, titre: "Session validée", detail: "Vous êtes mis en relation avec l'intervenant" },
    { dE: undefined, titre: "Rappel J-2", detail: "Vous transmettez la convocation aux élèves" },
  ],
} as const;
