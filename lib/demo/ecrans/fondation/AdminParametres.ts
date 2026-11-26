// Données de démonstration de l'écran AdminParametres (maquette design/maquettes/AdminParametres.dc.html).
export const AdminParametres = {
  rows: [
    { titre: "Thèmes", detail: "Santé, Numérique, Droit, Entrepreneuriat, Insertion et 3 autres" },
    { titre: "Universités", detail: "5 partenaires, 3 en attente" },
    { titre: "Chartes", detail: "Tisseur, université, entreprise" },
  ],
  rows2: [
    { texte: "Proposition envoyée à un intervenant" },
    { texte: "Rappel de session J-2" },
    { texte: "Lien d'évaluation aux étudiants" },
    { texte: "Remerciement après la session" },
  ],
  switchs: [
    { texte: "E-mail", detail: "Expéditeur : contact@fondation-m.sn" },
    { texte: "SMS", detail: "Rappels et codes de connexion" },
    { texte: "WhatsApp", detail: "Rappels de session" },
    { texte: "Assistant de la plateforme", detail: "Répond à partir des données de la plateforme" },
  ],
} as const;
