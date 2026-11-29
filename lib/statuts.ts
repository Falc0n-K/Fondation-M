// Statuts d'une demande, communs à l'Université, à l'École, à l'Intervenant et à la Fondation.
// Un seul moteur : les écrans diffèrent, la logique et les mots restent les mêmes partout.

export type StatutDemande =
  | "envoyee"
  | "en_recherche"
  | "proposee"
  | "a_confirmer"
  | "planifiee"
  | "tenue"
  | "evaluee"
  | "annulee";

export type Proprietaire = "fondation" | "tisseur" | "etablissement" | "personne";

export type DefinitionStatut = {
  code: StatutDemande;
  libelle: string;
  /** Slug utilisé dans l'URL (?statut=...) */
  slug: string;
  /** Qui doit agir pour que la demande avance */
  proprietaire: Proprietaire;
  /** Délai promis pour cette étape, en heures (null : pas de délai) */
  delaiHeures: number | null;
  /** Classe de couleur Astre : m-alerte (terracotta), m-doux (prune), m-ok (vert), m-neutre */
  couleur: "m-alerte" | "m-doux" | "m-ok" | "m-neutre";
  /** Action principale, du point de vue du propriétaire */
  action: string;
  /** Phrase courte pour la timeline */
  etape: string;
};

export const STATUTS: DefinitionStatut[] = [
  {
    code: "envoyee",
    libelle: "Envoyée",
    slug: "envoyee",
    proprietaire: "fondation",
    delaiHeures: 24,
    couleur: "m-alerte",
    action: "Prendre en charge",
    etape: "Demande envoyée à la Fondation",
  },
  {
    code: "en_recherche",
    libelle: "En recherche",
    slug: "en-recherche",
    proprietaire: "fondation",
    delaiHeures: 72,
    couleur: "m-alerte",
    action: "Proposer un tisseur",
    etape: "La Fondation cherche le bon tisseur",
  },
  {
    code: "proposee",
    libelle: "Proposée au tisseur",
    slug: "proposee",
    proprietaire: "tisseur",
    delaiHeures: 48,
    couleur: "m-doux",
    action: "Répondre à la proposition",
    etape: "Proposée au tisseur",
  },
  {
    code: "a_confirmer",
    libelle: "À confirmer",
    slug: "a-confirmer",
    proprietaire: "etablissement",
    delaiHeures: 48,
    couleur: "m-doux",
    action: "Confirmer le créneau",
    etape: "Le tisseur a accepté, l'établissement confirme",
  },
  {
    code: "planifiee",
    libelle: "Planifiée",
    slug: "planifiee",
    proprietaire: "etablissement",
    delaiHeures: null,
    couleur: "m-ok",
    action: "Préparer la session",
    etape: "Session planifiée",
  },
  {
    code: "tenue",
    libelle: "Tenue",
    slug: "tenue",
    proprietaire: "etablissement",
    delaiHeures: 168,
    couleur: "m-ok",
    action: "Clore le bilan",
    etape: "Session tenue",
  },
  {
    code: "evaluee",
    libelle: "Évaluée",
    slug: "evaluee",
    proprietaire: "personne",
    delaiHeures: null,
    couleur: "m-ok",
    action: "Voir le bilan",
    etape: "Bilan et avis reçus",
  },
  {
    code: "annulee",
    libelle: "Annulée",
    slug: "annulee",
    proprietaire: "personne",
    delaiHeures: null,
    couleur: "m-neutre",
    action: "Voir le motif",
    etape: "Demande annulée",
  },
];

export const statut = (code: StatutDemande): DefinitionStatut =>
  STATUTS.find((s) => s.code === code) as DefinitionStatut;

export const statutDepuisSlug = (slug: string | null | undefined): DefinitionStatut | undefined =>
  STATUTS.find((s) => s.slug === slug);

/** Ordre des étapes dans la timeline (l'annulation sort du chemin). */
export const PARCOURS: StatutDemande[] = [
  "envoyee",
  "en_recherche",
  "proposee",
  "a_confirmer",
  "planifiee",
  "tenue",
  "evaluee",
];

export const libelleProprietaire: Record<Proprietaire, string> = {
  fondation: "La Fondation",
  tisseur: "Le tisseur",
  etablissement: "L'établissement",
  personne: "Plus rien à faire",
};

/** Statuts qui demandent une action de la Fondation : la file « à traiter ». */
export const A_TRAITER: StatutDemande[] = ["envoyee", "en_recherche"];
/** Statuts en attente d'un tiers (tisseur ou établissement). */
export const EN_ATTENTE: StatutDemande[] = ["proposee", "a_confirmer"];
