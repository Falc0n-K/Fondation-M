// Données de démonstration de l'écran Alertes (maquette design/maquettes/Alertes.dc.html).
export const Alertes = {
  cards: [
    {
      lab: "Annulations tardives",
      styleP: { color: "var(--accent)" },
      big: "1",
      evol: "Moins de 48 h avant",
    },
    { lab: "Absences", styleP: undefined, big: "1", evol: "Intervenant non présent" },
    { lab: "Créneaux orphelins", styleP: undefined, big: "1", evol: "Réservés sans intervenant" },
    { lab: "Résolues ce mois", styleP: undefined, big: "9", evol: "Délai moyen 6 h" },
  ],
  boutons: [
    { presse: "true", bouton: "Ouvertes" },
    { presse: undefined, bouton: "Résolues" },
    { presse: undefined, bouton: "Annulations" },
    { presse: undefined, bouton: "Absences" },
    { presse: undefined, bouton: "Créneaux orphelins" },
  ],
} as const;
