// Données de démonstration de l'écran EcoleReserver2 (maquette design/maquettes/EcoleReserver2.dc.html).
export const EcoleReserver2 = {
  boutons: [
    { bouton: "Un élève", presse: undefined },
    { bouton: "Un groupe", presse: "true" },
    { bouton: "Une classe entière", presse: undefined },
  ],
  tags: [{ tag: "Moussa Faye" }, { tag: "Fatou Guèye" }, { tag: "Awa Ndiaye" }, { tag: "et 29 autres" }],
  elements: [
    { dE: "cours", titre: "Baïla Diallo est notifié", detail: "Immédiatement" },
    { dE: undefined, titre: "La Fondation est informée", detail: "Elle suit le rendez-vous" },
    { dE: undefined, titre: "Rappel J-2", detail: "Vous transmettez la convocation aux élèves" },
  ],
} as const;
