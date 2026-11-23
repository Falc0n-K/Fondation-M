// Données de démonstration de l'écran InscUniv4 (maquette design/maquettes/InscUniv4.dc.html).
export const InscUniv4 = {
  elements: [
    { dE: "fait", texte: "Établissement" },
    { dE: "fait", texte: "Référent" },
    { dE: "fait", texte: "Justificatif" },
    { dE: "cours", texte: "Validation" },
    { dE: "avenir", texte: "Premiers pas" },
  ],
  elements2: [
    { dE: "fait", titre: "Inscription reçue", detail: "Aujourd'hui, 11 h 42" },
    {
      dE: "cours",
      titre: "Vérification par la Fondation",
      detail: "Sous 48 à 72 h. Un appel rapide est possible.",
    },
    { dE: "avenir", titre: "Compte activé", detail: "Vous recevez un e-mail et accédez à votre espace." },
  ],
} as const;
