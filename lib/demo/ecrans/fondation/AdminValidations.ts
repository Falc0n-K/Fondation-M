// Données de démonstration de l'écran AdminValidations (maquette design/maquettes/AdminValidations.dc.html).
export const AdminValidations = {
  boutons: [
    { presse: "true", bouton: "Tout" },
    { presse: undefined, bouton: "Établissements" },
    { presse: undefined, bouton: "Intervenants" },
  ],
  oks: [
    { classe: "ok", ok: "✓ Compte activé" },
    { classe: "ok", ok: "✓ Profil de l'école complet" },
    { classe: "no", ok: "○ Rôle du référent vérifié" },
  ],
  oks2: [
    { classe: "ok", ok: "✓ Métier et entreprise vérifiés" },
    { classe: "no", ok: "○ Entretien avec la Fondation" },
    { classe: "no", ok: "○ Charte signée" },
  ],
  oks3: [
    { ok: "✓ Métier et entreprise vérifiés" },
    { ok: "✓ Entretien avec la Fondation" },
    { ok: "✓ Charte signée" },
  ],
  oks4: [
    { classe: "ok", ok: "✓ Compte activé" },
    { classe: "no", ok: "○ Profil complet" },
    { classe: "ok", ok: "✓ Justificatif reçu" },
  ],
} as const;
