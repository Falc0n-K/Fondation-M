// Données de démonstration de l'écran EcoleActiv2 (maquette design/maquettes/EcoleActiv2.dc.html).
export const EcoleActiv2 = {
  elements: [
    { dE: "fait", texte: "Mot de passe" },
    { dE: "cours", texte: "Profil de l'école" },
    { dE: "avenir", texte: "Validation" },
  ],
  choix: [
    { libelle: "Collège", checked: false },
    { libelle: "Seconde", checked: true },
    { libelle: "Première", checked: true },
    { libelle: "Terminale", checked: true },
    { libelle: "Post-bac", checked: false },
  ],
  choix2: [
    { checked: true, libelle: "Scientifique" },
    { checked: true, libelle: "Littéraire" },
    { checked: false, libelle: "Économique" },
    { checked: true, libelle: "Technique" },
    { checked: false, libelle: "Professionnelle" },
  ],
} as const;
