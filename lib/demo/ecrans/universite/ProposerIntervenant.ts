// Données de démonstration de l'écran ProposerIntervenant (maquette design/maquettes/ProposerIntervenant.dc.html).
export const ProposerIntervenant = {
  boutons: [
    { presse: "true", bouton: "Santé" },
    { presse: undefined, bouton: "Numérique" },
    { presse: undefined, bouton: "Droit" },
    { presse: "true", bouton: "Insertion" },
    { presse: undefined, bouton: "Entrepreneuriat" },
  ],
  elements: [
    { titre: "La Fondation reçoit votre proposition", detail: "Aujourd'hui" },
    {
      titre: "Elle invite la personne à candidater",
      detail: "Un lien d'inscription simplifié, déjà prérempli",
    },
    { titre: "Échange et charte", detail: "Comme pour chaque tisseur de destin" },
    { titre: "Vous êtes prévenu", detail: "Dès que le profil est validé" },
  ],
} as const;
