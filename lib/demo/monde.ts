// Le monde de la démo : source unique de vérité pour toutes les données fictives.
// Établissements, référents, équipe de la Fondation, tisseurs, demandes, sessions,
// émargements, avis, alertes et notifications. Aucun écran ne recopie un chiffre :
// il le calcule depuis ce fichier, via lib/moteur.ts (et lib/data.ts côté serveur).
//
// Noms et chiffres fictifs, cohérents avec les maquettes. Jour de la démo : jeudi 26 novembre 2026.
import { ajouterHeures } from "@/lib/dates";
import type { StatutDemande } from "@/lib/statuts";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type TypeEtablissement = "universite" | "lycee" | "college";
export type StatutCompte = "invite" | "a_valider" | "valide" | "refuse";
export type Teinte = "" | "t" | "j";
export type Domaine = "sante" | "droit" | "rh" | "numerique" | "arts" | "entrepreneuriat";

export const DOMAINES: Record<Domaine, string> = {
  sante: "Santé",
  droit: "Droit",
  rh: "CV, entretien et insertion",
  numerique: "Numérique",
  arts: "Arts et culture",
  entrepreneuriat: "Entrepreneuriat",
};

export type Etablissement = {
  id: string;
  sigle: string;
  nom: string;
  type: TypeEtablissement;
  ville: string;
  lieuHabituel: string;
  lat: number;
  lng: number;
  teinte: Teinte;
  referentId: string;
  statutCompte: StatutCompte;
  verifications: { compteActive: boolean; profilComplet: boolean; roleVerifie: boolean };
  inviteLe: string;
  activeLe?: string;
  valideLe?: string;
  /** « inscription » : l'université s'est inscrite seule depuis le site ; sinon invitée par la Fondation. */
  origine?: "invitation" | "inscription";
  /** Domaine des adresses de l'établissement (« ugb.edu.sn »), comparé à l'e-mail du référent. */
  domaine?: string;
  service?: string;
  effectif?: string;
  adresse?: string;
  /** Lettre de désignation du référent, signée par le recteur, le doyen ou le chef de service. */
  justificatif?: { fichier: string; taille: string; signataire: string; deposeLe: string };
  /** Signalement posé à l'inscription, à lever par la Fondation avant validation. */
  signalement?: { type: "verification_renforcee"; motif: string; creeLe: string };
  /** Profil complété à l'activation (écoles) */
  profil?: { niveaux: string[]; filieres: string[]; effectif: string; telephone: string };
};

export type Referent = {
  id: string;
  civilite?: "Madame" | "Monsieur";
  prenom: string;
  nom: string;
  /** Nom d'affichage : « Mme Lemare », « Moussa Sarr » */
  affichage: string;
  fonction: string;
  etablissementId: string;
  email: string;
  /** Visible par la Fondation seulement */
  telephone?: string;
};

export type RoleFondation =
  | "fondation_admin"
  | "fondation_coordination"
  | "fondation_intervenants"
  | "fondation_impact";

export type MembreFondation = {
  id: string;
  prenom: string;
  nom: string;
  role: RoleFondation;
  email: string;
  teinte: Teinte;
  derniereConnexion: string;
};

export type StatutTisseur = "candidature" | "valide" | "suspendu" | "refuse";

export type Tisseur = {
  id: string;
  civilite: "Madame" | "Monsieur";
  prenom: string;
  nom: string;
  metier: string;
  metierLong: string;
  domaines: Domaine[];
  ville: string;
  lat: number;
  lng: number;
  photo?: string;
  teinte: Teinte;
  disponibilite: string;
  formats: string[];
  presentation: string;
  parcours: { titre: string; detail: string }[];
  statut: StatutTisseur;
  candidatureLe: string;
  engageDepuis?: string;
  verifications: { metier: boolean; entretien: boolean; charte: boolean };
  /** Jours où le tisseur est disponible (« lundi », « mercredi »...) */
  jours?: string[];
  preferences?: { propositionsEmail: boolean; visible: boolean; pause: boolean };
  /** Établissement qui a proposé ce profil à la Fondation */
  proposePar?: string;
  /** Coordonnées connues de la Fondation seule */
  email?: string;
  telephone?: string;
};

export type OrigineDemande = "universite" | "ecole" | "fondation" | "tisseur";

export type EvenementHistorique = {
  quand: string;
  quoi: string;
  qui: string;
  /** Statut atteint à cette étape, s'il change */
  statut?: StatutDemande;
  motif?: string;
};

export type Demande = {
  id: string;
  origine: OrigineDemande;
  etablissementId: string;
  theme: string;
  domaine: Domaine;
  public: string;
  places: number;
  date: string;
  fin: string;
  lieu: string;
  precisions: string;
  documents: string[];
  /** « fondation » : la Fondation choisit ; sinon l'établissement a indiqué un tisseur souhaité */
  choix: "fondation" | "etablissement";
  tisseurSouhaiteId?: string;
  tisseurId?: string;
  statut: StatutDemande;
  /** Personne de la Fondation qui suit la demande */
  suiviPar?: string;
  recueLe: string;
  historique: EvenementHistorique[];
  motifAnnulation?: string;
  /** Format choisi quand la Fondation organise elle-même la session */
  format?: string;
};

export type Session = {
  id: string;
  demandeId: string;
  etablissementId: string;
  tisseurId?: string;
  theme: string;
  debut: string;
  fin: string;
  lieu: string;
  public: string;
  inscrits: number;
  /** Jeunes émargés (présents réels) */
  presents: number;
  /** Répartition des notes des avis anonymes, de 1 à 5 étoiles */
  notes: [number, number, number, number, number];
  mineurs: boolean;
  /** Écran 2 de l'avis : connaissance du métier avant et après (moyennes sur 5) */
  avant: number;
  apres: number;
  /** Nombre d'avis qui choisissent une prochaine étape (stage, filière, contact) */
  etapeDefinie: number;
  /** Nombre d'avis qui recommanderaient la session à un ami */
  recommandent: number;
  remerciement?: string;
  /** Université : le QR unique sert d'abord à émarger, puis aux avis une fois l'émargement clos. */
  phase?: "emargement" | "avis";
  /** Supports déposés par le tisseur pour préparer la session */
  supports?: string[];
  /** Étudiants majeurs émargés (QR code ou saisie sur place). Jamais pour les mineurs : l'école tient sa feuille. */
  emargements?: Emargement[];
  /** Questions posées à l'avance par les étudiants, transmises au tisseur sans nom */
  questions?: string[];
  /** Répartition agrégée des présents (jamais nominative) : filles et femmes, tranches d'âge. Sert aux bilans des partenaires. */
  profil?: ProfilJeunes;
};

export type TrancheAge = "11-14" | "15-17" | "18-20" | "21-25" | "26+";
export const TRANCHES_AGE: TrancheAge[] = ["11-14", "15-17", "18-20", "21-25", "26+"];
export type ProfilJeunes = { femmes: number; ages: Record<TrancheAge, number> };

export type Emargement = { nom: string; numero?: string; filiere: string; quand: string; main?: boolean };

export type Phrase = { sessionId: string; texte: string };

export type TypeAlerte = "annulation_tardive" | "sans_tisseur" | "relance" | "absence";

export type Alerte = {
  id: string;
  type: TypeAlerte;
  demandeId: string;
  creeLe: string;
  detail: string;
  resolueLe?: string;
  resolution?: string;
};

export type EspaceNotif = "fondation" | "etablissement" | "intervenant";
export type CategorieNotif = "demandes" | "sessions" | "avis" | "comptes";

export type Notification = {
  id: string;
  espace: EspaceNotif;
  categorie: CategorieNotif;
  quand: string;
  /** Texte avec **gras** autorisé */
  texte: string;
  lien: string;
  lue: boolean;
  demandeId?: string;
  /** Espace établissement : l'établissement destinataire */
  etablissementId?: string;
};

export type EntreeJournal = { quand: string; qui: string; quoi: string };

/** Les trois parties d'un fil de messages : la Fondation est toujours au milieu. */
export type Cote = "fondation" | "etablissement" | "tisseur";

export type Message = {
  id: string;
  quand: string;
  /** Nom affiché de l'auteur : « Moussa Sarr, UGB », « Awa Diop » */
  de: string;
  /** Nom affiché du destinataire */
  a: string;
  texte: string;
  /** Fil de la demande (un fil par demande) */
  demandeId?: string;
  /** Qui écrit : l'établissement et le tisseur écrivent toujours à la Fondation */
  auteur: Cote;
  /** Établissement ou tisseur auteur, pour ne montrer à chacun que son fil */
  auteurId?: string;
  destinataire: Cote;
  destinataireId?: string;
  /** Message relayé par la Fondation : qui l'avait écrit, et qui l'a relayé */
  relaye?: { origineId: string; deCote: Cote; deNom: string; par: string };
  /** Pour un message reçu par la Fondation : parties à qui il a déjà été relayé */
  relayeVers?: Cote[];
  /** Lu par son destinataire */
  lu: boolean;
};

/* Modèles des messages automatiques (e-mail, SMS, WhatsApp) */
export type Canal = "email" | "sms" | "whatsapp";
export type DestinataireModele = "etablissement" | "eleves_par_ecole" | "tisseur" | "fondation" | "partenaire";
export type EvenementModele =
  | "demande_recue"
  | "prise_en_charge"
  | "proposition_tisseur"
  | "acceptation"
  | "confirmation_creneau"
  | "rappel_j2"
  | "annulation"
  | "remerciement"
  | "invitation_etablissement"
  | "invitation_partenaire";

export type ModeleMessage = {
  id: string;
  evenement: EvenementModele;
  canal: Canal;
  destinataire: DestinataireModele;
  /** Objet, pour les e-mails seulement */
  objet?: string;
  texte: string;
  actif: boolean;
  modifieLe?: string;
  modifiePar?: string;
};

/** Préférences personnelles de notification, par espace connecté */
export type Preferences = { plateforme: boolean; email: boolean; sms: boolean; whatsapp: boolean; resume: "immediat" | "quotidien" };

/** Élève d'une école : données minimales (décision 3), visibles par l'école seulement. */
export type Eleve = { id: string; prenom: string; nom: string; classe: string; filiere: string; autorisation: boolean; photos: boolean; sessions: number };

export type Rapport = { id: string; titre: string; perimetre: string; texte: string; publieLe: string; pour: string; jeunes: number; presence: number; note: number; /** Mécène ou partenaire destinataire : seul lui le voit dans son espace */ bailleurId: string };

/* Mécènes et partenaires financiers : sur invitation uniquement (décision du 27 novembre 2026). */
export type Programme = {
  id: string;
  nom: string;
  /** Domaines des sessions comptées dans le programme (vide : tous les domaines) */
  domaines: Domaine[];
  /** Fléchage vers des établissements précis (vide ou absent : tous) */
  etablissements?: string[];
  annee: number;
  statut: "en_cours" | "termine";
  /** Nombre de sessions prévues à la convention */
  objectifSessions: number;
  /** Montants en FCFA, fournis par le partenaire et la comptabilité de la Fondation */
  engage: number;
  utilise: number;
  repartition: { poste: string; part: number }[];
};

export type Bailleur = {
  id: string;
  nom: string;
  /** Mécène individuel, fondation ou entreprise : le ton et les bilans s'adaptent. */
  type?: "individuel" | "fondation" | "entreprise";
  contact: { prenom: string; nom: string; fonction: string; email: string };
  statut: "invite" | "actif";
  inviteLe: string;
  activeLe?: string;
  invitePar: string;
  programmes: Programme[];
  /** Ce que le partenaire veut suivre, choisi à l'ouverture de son espace */
  interets?: string[];
};

export type SujetDemandeBailleur = "fonds" | "financer" | "visite";

export type DemandeBailleur = {
  id: string;
  bailleurId: string;
  sujet: SujetDemandeBailleur;
  titre: string;
  programme: string;
  message: string;
  recueLe: string;
  statut: "nouvelle" | "en_cours" | "repondue";
  reponse?: string;
  reponduLe?: string;
};

/** Réglages modifiables par la direction ; les règles du programme, elles, viennent des décisions. */
export type Parametres = {
  canaux: { email: boolean; sms: boolean; whatsapp: boolean; assistant: boolean };
};

export type Monde = {
  etablissements: Etablissement[];
  referents: Referent[];
  equipe: MembreFondation[];
  tisseurs: Tisseur[];
  demandes: Demande[];
  sessions: Session[];
  phrases: Phrase[];
  alertes: Alerte[];
  notifications: Notification[];
  journal: EntreeJournal[];
  messages: Message[];
  rapports: Rapport[];
  eleves: Eleve[];
  modeles: ModeleMessage[];
  preferences: Record<EspaceNotif, Preferences>;
  bailleurs: Bailleur[];
  demandesBailleurs: DemandeBailleur[];
  parametres: Parametres;
};

/* ------------------------------------------------------------------ */
/* Établissements et référents                                          */
/* ------------------------------------------------------------------ */

const etablissements: Etablissement[] = [
  {
    id: "ugb", sigle: "UGB", nom: "Université Gaston Berger", type: "universite", ville: "Saint-Louis",
    lieuHabituel: "Amphithéâtre B, campus de Sanar", lat: 16.06, lng: -16.42, teinte: "", referentId: "moussa-sarr",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-01T10:00", activeLe: "2026-09-02T09:00", valideLe: "2026-09-03T11:00",
  },
  {
    id: "ucad", sigle: "UCAD", nom: "Université Cheikh Anta Diop", type: "universite", ville: "Dakar",
    lieuHabituel: "Grand amphithéâtre, Fann", lat: 14.69, lng: -17.46, teinte: "t", referentId: "fatimata-kane",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-01T10:00", activeLe: "2026-09-01T16:00", valideLe: "2026-09-02T10:00",
  },
  {
    id: "uasz", sigle: "UASZ", nom: "Université Assane Seck", type: "universite", ville: "Ziguinchor",
    lieuHabituel: "Salle des conférences, Diabir", lat: 12.56, lng: -16.27, teinte: "j", referentId: "ousmane-badji",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-05T10:00", activeLe: "2026-09-07T09:00", valideLe: "2026-09-08T15:00",
  },
  {
    id: "uadb", sigle: "UADB", nom: "Université Alioune Diop", type: "universite", ville: "Bambey",
    lieuHabituel: "Amphithéâtre 1, campus de Bambey", lat: 14.7, lng: -16.45, teinte: "", referentId: "ndeye-faye",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-05T10:00", activeLe: "2026-09-09T11:00", valideLe: "2026-09-10T09:00",
  },
  {
    id: "uidt", sigle: "UIDT", nom: "Université Iba Der Thiam", type: "universite", ville: "Thiès",
    lieuHabituel: "Amphithéâtre Senghor", lat: 14.79, lng: -16.93, teinte: "t", referentId: "cheikh-mbaye",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-10T10:00", activeLe: "2026-09-12T10:00", valideLe: "2026-09-14T10:00",
  },
  {
    // Établissement de Mme Lemare, persona de l'espace établissement (note de cadrage) : enseignement supérieur.
    id: "ism", sigle: "ISM", nom: "Groupe ISM", type: "universite", ville: "Dakar",
    lieuHabituel: "Auditorium du campus de Dakar", lat: 14.7, lng: -17.47, teinte: "t", referentId: "lemare",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-01T10:00", activeLe: "2026-09-01T11:00", valideLe: "2026-09-01T15:00", domaine: "ism.demo.sn",
  },
  {
    id: "manguiers", sigle: "Les Manguiers", nom: "Lycée Les Manguiers", type: "lycee", ville: "Dakar",
    lieuHabituel: "Salle polyvalente du lycée", lat: 14.72, lng: -17.47, teinte: "j", referentId: "aminata-sow",
    statutCompte: "valide", verifications: { compteActive: true, profilComplet: true, roleVerifie: true },
    inviteLe: "2026-09-15T10:00", activeLe: "2026-09-16T08:00", valideLe: "2026-09-17T10:00",
  },
  {
    id: "filaos", sigle: "Les Filaos", nom: "Collège Les Filaos", type: "college", ville: "Rufisque",
    lieuHabituel: "CDI du collège", lat: 14.72, lng: -17.27, teinte: "t", referentId: "ibou-sene",
    statutCompte: "a_valider", verifications: { compteActive: true, profilComplet: true, roleVerifie: false },
    inviteLe: "2026-11-20T10:00", activeLe: "2026-11-25T17:00",
  },
];

const referents: Referent[] = [
  { id: "moussa-sarr", civilite: "Monsieur", prenom: "Moussa", nom: "Sarr", affichage: "Moussa Sarr", fonction: "Responsable de l'insertion professionnelle", etablissementId: "ugb", email: "moussa.sarr@ugb.demo.sn" },
  { id: "fatimata-kane", civilite: "Madame", prenom: "Fatimata", nom: "Kane", affichage: "Fatimata Kane", fonction: "Directrice du bureau des stages", etablissementId: "ucad", email: "fatimata.kane@ucad.demo.sn" },
  { id: "ousmane-badji", civilite: "Monsieur", prenom: "Ousmane", nom: "Badji", affichage: "Ousmane Badji", fonction: "Chargé de l'orientation", etablissementId: "uasz", email: "ousmane.badji@uasz.demo.sn" },
  { id: "ndeye-faye", civilite: "Madame", prenom: "Ndèye", nom: "Faye", affichage: "Ndèye Faye", fonction: "Responsable de la vie étudiante", etablissementId: "uadb", email: "ndeye.faye@uadb.demo.sn" },
  { id: "cheikh-mbaye", civilite: "Monsieur", prenom: "Cheikh", nom: "Mbaye", affichage: "Cheikh Mbaye", fonction: "Chargé des relations entreprises", etablissementId: "uidt", email: "cheikh.mbaye@uidt.demo.sn" },
  { id: "lemare", civilite: "Madame", prenom: "Claire", nom: "Lemare", affichage: "Mme Lemare", fonction: "Directrice des relations extérieures et internationales", etablissementId: "ism", email: "c.lemare@ism.demo.sn" },
  { id: "aminata-sow", civilite: "Madame", prenom: "Aminata", nom: "Sow", affichage: "Mme Sow", fonction: "Référente orientation", etablissementId: "manguiers", email: "a.sow@manguiers.demo.sn" },
  { id: "ibou-sene", civilite: "Monsieur", prenom: "Ibou", nom: "Sène", affichage: "M. Sène", fonction: "Conseiller principal d'éducation", etablissementId: "filaos", email: "i.sene@filaos.demo.sn" },
];

/* ------------------------------------------------------------------ */
/* Équipe de la Fondation                                               */
/* ------------------------------------------------------------------ */

const equipe: MembreFondation[] = [
  { id: "awa", prenom: "Awa", nom: "Diop", role: "fondation_coordination", email: "awa.diop@fondation-m.demo.sn", teinte: "", derniereConnexion: "2026-11-26T08:40" },
  { id: "samirath", prenom: "Samirath", nom: "Ndiaye", role: "fondation_admin", email: "samirath.ndiaye@fondation-m.demo.sn", teinte: "t", derniereConnexion: "2026-11-25T18:10" },
  { id: "pape", prenom: "Pape", nom: "Lo", role: "fondation_intervenants", email: "pape.lo@fondation-m.demo.sn", teinte: "j", derniereConnexion: "2026-11-24T11:00" },
  { id: "marieme", prenom: "Marième", nom: "Touré", role: "fondation_impact", email: "marieme.toure@fondation-m.demo.sn", teinte: "", derniereConnexion: "2026-11-21T16:30" },
];

/* ------------------------------------------------------------------ */
/* Tisseurs                                                             */
/* ------------------------------------------------------------------ */

const tisseurs: Tisseur[] = [
  {
    id: "mame", civilite: "Madame", prenom: "Mame Diarra", nom: "Fall", metier: "Sage-femme", metierLong: "Sage-femme à la maternité de Rao",
    domaines: ["sante"], ville: "Rao", lat: 15.95, lng: -16.4, photo: "/images/intervenants/mame.jpg", teinte: "",
    disponibilite: "Libre le mardi et le vendredi après-midi", formats: ["Conférence", "Atelier en petit groupe"],
    presentation: "Sage-femme depuis douze ans, j'accompagne les naissances à Rao et je forme les jeunes collègues. Je veux montrer aux jeunes qu'on peut faire un métier exigeant et profondément humain près de chez soi.",
    parcours: [
      { titre: "Maternité de Rao", detail: "Sage-femme, depuis 2018" },
      { titre: "Hôpital régional de Saint-Louis", detail: "Sage-femme, 2014 à 2018" },
      { titre: "École nationale de développement sanitaire et social", detail: "Diplôme de sage-femme, 2014" },
    ],
    statut: "valide", candidatureLe: "2025-11-10T10:00", engageDepuis: "2025-11-26",
    verifications: { metier: true, entretien: true, charte: true },
  },
  {
    id: "baila", civilite: "Monsieur", prenom: "Baïla", nom: "Diallo", metier: "Juriste", metierLong: "Juriste en droit social",
    domaines: ["droit", "rh"], ville: "Dakar", lat: 14.69, lng: -17.44, photo: "/images/intervenants/baila.jpg", teinte: "",
    disponibilite: "Libre le jeudi", formats: ["Conférence", "Atelier en petit groupe", "Panel"],
    presentation: "Juriste en droit social dans un cabinet de Dakar, j'explique aux jeunes leurs droits avant leur premier contrat. Personne ne devrait signer sans comprendre.",
    parcours: [
      { titre: "Cabinet Ndiaye et associés, Dakar", detail: "Juriste en droit social, depuis 2019" },
      { titre: "Inspection du travail de Dakar", detail: "Stagiaire, 2018" },
      { titre: "Université Cheikh Anta Diop", detail: "Master en droit social, 2018" },
    ],
    statut: "valide", candidatureLe: "2026-01-12T10:00", engageDepuis: "2026-01-20",
    verifications: { metier: true, entretien: true, charte: true },
  },
  {
    id: "rokhaya", civilite: "Madame", prenom: "Rokhaya", nom: "Gueye", metier: "DRH", metierLong: "Directrice des ressources humaines",
    domaines: ["rh", "entrepreneuriat"], ville: "Dakar", lat: 14.71, lng: -17.45, photo: "/images/intervenants/rokhaya.jpg", teinte: "j",
    disponibilite: "Libre le vendredi", formats: ["Atelier en petit groupe", "Conférence"],
    presentation: "Je recrute depuis quinze ans. Je donne aux jeunes ce que j'aurais aimé savoir à leur âge : comment un recruteur lit un CV et ce qu'il cherche vraiment en entretien.",
    parcours: [
      { titre: "Groupe Sahel Distribution, Dakar", detail: "Directrice des ressources humaines, depuis 2017" },
      { titre: "Cabinet de recrutement Teranga", detail: "Consultante, 2011 à 2017" },
    ],
    statut: "valide", candidatureLe: "2025-10-02T10:00", engageDepuis: "2025-10-10",
    verifications: { metier: true, entretien: true, charte: true },
  },
  {
    id: "khady", civilite: "Madame", prenom: "Khady", nom: "Ba", metier: "Pharmacienne", metierLong: "Pharmacienne, fondatrice de la pharmacie Ba",
    domaines: ["sante", "entrepreneuriat"], ville: "Thiès", lat: 14.79, lng: -16.92, photo: "/images/intervenants/khady.jpg", teinte: "t",
    disponibilite: "Mercredi et samedi, plutôt le matin", formats: ["Conférence", "Atelier en petit groupe", "Panel"],
    presentation: "Pharmacienne depuis 8 ans, j'ai ouvert ma propre officine en 2021. Je veux montrer aux étudiants qu'on peut allier santé et entrepreneuriat, et parler des débouchés hors de l'hôpital.",
    parcours: [
      { titre: "Pharmacie Ba, Thiès", detail: "Fondatrice, depuis 2021" },
      { titre: "Pharmacie du Plateau, Dakar", detail: "Pharmacienne adjointe, 2016 à 2021" },
      { titre: "Université Cheikh Anta Diop", detail: "Doctorat en pharmacie, 2016" },
    ],
    statut: "valide", candidatureLe: "2026-09-01T10:00", engageDepuis: "2026-09-10",
    verifications: { metier: true, entretien: true, charte: true },
  },
  {
    id: "ousmane", civilite: "Monsieur", prenom: "Ousmane", nom: "Sy", metier: "Pharmacien", metierLong: "Pharmacien hospitalier",
    domaines: ["sante"], ville: "Saint-Louis", lat: 16.02, lng: -16.49, photo: "/images/intervenants/ousmane.jpg", teinte: "j",
    disponibilite: "Libre le lundi", formats: ["Conférence"],
    presentation: "Pharmacien à l'hôpital de Saint-Louis, je raconte le métier tel qu'il est : la rigueur, les gardes, et la fierté de soigner sans qu'on le voie.",
    parcours: [
      { titre: "Hôpital régional de Saint-Louis", detail: "Pharmacien hospitalier, depuis 2015" },
      { titre: "Université Cheikh Anta Diop", detail: "Doctorat en pharmacie, 2014" },
    ],
    statut: "valide", candidatureLe: "2026-02-14T10:00", engageDepuis: "2026-02-20",
    verifications: { metier: true, entretien: true, charte: true },
  },
  {
    id: "ibrahima", civilite: "Monsieur", prenom: "Ibrahima", nom: "Ndoye", metier: "Développeur", metierLong: "Développeur, fondateur de startup",
    domaines: ["numerique", "entrepreneuriat"], ville: "Dakar", lat: 14.72, lng: -17.47, photo: "/images/intervenants/ibrahima.jpg", teinte: "j",
    disponibilite: "En visio ou le samedi", formats: ["Conférence", "Panel", "Atelier en petit groupe"],
    presentation: "J'ai appris à coder seul, puis j'ai fondé une jeune pousse qui emploie douze personnes à Dakar. Je veux que chaque jeune sache que le numérique lui est ouvert.",
    parcours: [
      { titre: "Jàng Tech, Dakar", detail: "Fondateur et développeur, depuis 2020" },
      { titre: "Orange Digital Center", detail: "Formateur, 2018 à 2020" },
    ],
    statut: "valide", candidatureLe: "2025-12-01T10:00", engageDepuis: "2025-12-05",
    verifications: { metier: true, entretien: true, charte: true },
  },
  {
    id: "omar", civilite: "Monsieur", prenom: "Omar", nom: "Fall", metier: "Photographe", metierLong: "Photographe et réalisateur",
    domaines: ["arts", "entrepreneuriat"], ville: "Dakar", lat: 14.68, lng: -17.43, photo: "/images/intervenants/omar.jpg", teinte: "t",
    disponibilite: "Libre le mercredi", formats: ["Atelier en petit groupe", "Conférence"],
    presentation: "Photographe et réalisateur, je vis de l'image depuis dix ans. Je montre aux jeunes qu'un métier artistique se construit, avec du travail et un peu d'audace.",
    parcours: [
      { titre: "Studio Lumière d'Afrique, Dakar", detail: "Photographe et réalisateur indépendant, depuis 2016" },
    ],
    statut: "valide", candidatureLe: "2026-03-01T10:00", engageDepuis: "2026-03-08",
    verifications: { metier: true, entretien: true, charte: true },
  },
  // Candidatures en cours de validation (pas encore tisseurs : pas de photo envoyée)
  {
    id: "fatou-sow", civilite: "Madame", prenom: "Fatou", nom: "Sow", metier: "Médecin urgentiste", metierLong: "Médecin urgentiste à l'hôpital Principal",
    domaines: ["sante"], ville: "Dakar", lat: 14.66, lng: -17.43, teinte: "",
    disponibilite: "Un samedi par mois", formats: ["Conférence"],
    presentation: "Médecin urgentiste, je veux parler aux jeunes qui rêvent de médecine de la réalité du métier, des longues études et de ce qui donne envie de continuer.",
    parcours: [
      { titre: "Hôpital Principal de Dakar", detail: "Médecin urgentiste, depuis 2019" },
      { titre: "Université Cheikh Anta Diop", detail: "Doctorat en médecine, 2018" },
    ],
    statut: "candidature", candidatureLe: "2026-11-23T14:00",
    verifications: { metier: true, entretien: true, charte: false },
  },
  {
    id: "mamadou-diallo", civilite: "Monsieur", prenom: "Mamadou", nom: "Diallo", metier: "Infirmier chef", metierLong: "Infirmier chef au centre de santé de Saint-Louis",
    domaines: ["sante"], ville: "Saint-Louis", lat: 16.03, lng: -16.5, teinte: "j",
    disponibilite: "Le mercredi après-midi", formats: ["Atelier en petit groupe"],
    presentation: "Infirmier depuis vingt ans, je veux transmettre ce métier du soin aux jeunes de Saint-Louis et leur montrer les chemins pour y arriver.",
    parcours: [
      { titre: "Centre de santé de Saint-Louis", detail: "Infirmier chef, depuis 2012" },
    ],
    statut: "candidature", candidatureLe: "2026-11-25T09:30",
    verifications: { metier: true, entretien: false, charte: false },
  },
  // Bêta entreprises : collaboratrice proposée par Teranga Digital, en cours de validation
  {
    id: "ndeye-sene", civilite: "Madame", prenom: "Ndèye", nom: "Sène", metier: "Cheffe de projet numérique", metierLong: "Cheffe de projet numérique, Teranga Digital",
    domaines: ["numerique", "rh"], ville: "Dakar", lat: 14.7, lng: -17.46, teinte: "t",
    disponibilite: "Un jeudi par mois", formats: ["Atelier en petit groupe"],
    presentation: "Je pilote des projets numériques depuis six ans. Je veux montrer aux jeunes qu'on peut entrer dans le numérique par la gestion de projet, sans être développeuse.",
    parcours: [{ titre: "Teranga Digital, Dakar", detail: "Cheffe de projet numérique, depuis 2020" }],
    statut: "candidature", candidatureLe: "2026-11-20T11:00", proposePar: "Teranga Digital",
    verifications: { metier: true, entretien: false, charte: false },
  },
];

/* ------------------------------------------------------------------ */
/* Sessions tenues ce trimestre (émargements et avis)                    */
/* ------------------------------------------------------------------ */

// [établissement, tisseur, thème, date, heure, présents, avis]
type Tenue = [string, string, string, string, string, number, number];
const tenues: Tenue[] = [
  ["ugb", "mame", "Métiers de la santé", "2026-10-02", "15:00", 52, 27],
  ["ugb", "baila", "Premier contrat : vos droits", "2026-10-09", "10:00", 48, 25],
  ["ugb", "rokhaya", "Atelier CV et entretien", "2026-10-16", "15:00", 45, 24],
  ["ugb", "ousmane", "Études de pharmacie, pas à pas", "2026-10-23", "10:00", 40, 21],
  ["ugb", "ibrahima", "Conférence numérique", "2026-10-30", "15:00", 50, 26],
  ["ugb", "omar", "Vivre de l'image", "2026-11-06", "15:00", 44, 23],
  ["ugb", "mame", "Les métiers de la naissance", "2026-11-13", "10:00", 47, 25],
  ["ugb", "rokhaya", "Réussir son premier entretien", "2026-11-20", "15:00", 45, 24],
  ["ism", "ibrahima", "Créer sa startup tech", "2026-10-05", "16:00", 60, 31],
  ["ucad", "rokhaya", "Atelier CV et entretien", "2026-10-08", "10:00", 55, 29],
  ["ucad", "baila", "Le droit du travail expliqué", "2026-10-14", "15:00", 70, 37],
  ["ucad", "khady", "Études de pharmacie, pas à pas", "2026-10-21", "10:00", 48, 25],
  ["ucad", "omar", "Vivre de l'image", "2026-10-27", "16:00", 62, 32],
  ["ucad", "ibrahima", "Conférence numérique", "2026-11-03", "15:00", 58, 30],
  ["ism", "rokhaya", "Se connaître pour mieux choisir", "2026-11-10", "10:00", 66, 34],
  ["ism", "baila", "Premier contrat : vos droits", "2026-11-12", "15:00", 51, 27],
  ["ucad", "khady", "Métiers de la santé", "2026-11-17", "10:00", 59, 31],
  ["ism", "ibrahima", "Panel entrepreneuriat", "2026-11-24", "16:00", 64, 33],
  ["uasz", "rokhaya", "Atelier CV et entretien", "2026-10-07", "10:00", 35, 19],
  ["uasz", "baila", "Le droit du travail expliqué", "2026-10-22", "10:00", 30, 16],
  ["uasz", "mame", "Métiers de la santé", "2026-11-05", "10:00", 28, 14],
  ["uasz", "ibrahima", "Conférence numérique", "2026-11-19", "10:00", 32, 16],
  ["uadb", "ousmane", "Études de pharmacie, pas à pas", "2026-10-12", "10:00", 25, 12],
  ["uadb", "rokhaya", "Orientation après la licence", "2026-10-29", "15:00", 30, 15],
  ["uadb", "khady", "Métiers de la santé", "2026-11-16", "10:00", 27, 13],
  ["uidt", "ibrahima", "Conférence numérique", "2026-10-15", "16:00", 33, 16],
  ["uidt", "khady", "Études de pharmacie, pas à pas", "2026-11-02", "10:00", 29, 14],
  ["uidt", "baila", "Premier contrat : vos droits", "2026-11-18", "15:00", 31, 15],
  ["manguiers", "mame", "Les métiers de la naissance", "2026-10-06", "11:00", 24, 12],
  ["manguiers", "rokhaya", "Réussir son premier entretien", "2026-10-13", "11:00", 28, 14],
  ["manguiers", "baila", "Le droit au quotidien", "2026-10-20", "11:00", 26, 13],
  ["manguiers", "ibrahima", "Les métiers du numérique", "2026-10-28", "11:00", 30, 15],
  ["manguiers", "khady", "Études de pharmacie, pas à pas", "2026-11-04", "11:00", 22, 11],
  ["manguiers", "omar", "Vivre de l'image", "2026-11-11", "11:00", 25, 12],
  ["manguiers", "rokhaya", "Rokhaya et les métiers des RH", "2026-11-25", "11:00", 27, 13],
];

// Profil de notes de chaque tisseur : part des avis à 5, 4 et 3 étoiles (le reste à 2).
const profils: Record<string, [number, number, number]> = {
  mame: [0.86, 0.12, 0.02],
  baila: [0.68, 0.26, 0.05],
  rokhaya: [0.88, 0.1, 0.02],
  khady: [0.72, 0.24, 0.04],
  ousmane: [0.62, 0.3, 0.06],
  ibrahima: [0.8, 0.16, 0.04],
  omar: [0.56, 0.34, 0.08],
};

// Écran 2 de l'avis, déterministe : les sessions les mieux notées font le plus progresser.
function ecran2(tisseurId: string, n: number) {
  const [p5] = profils[tisseurId];
  return {
    avant: Math.round((1.8 + (1 - p5) * 1.5) * 10) / 10,
    apres: Math.round((3.4 + p5 * 0.8) * 10) / 10,
    etapeDefinie: Math.round(n * (0.55 + p5 * 0.22)),
    recommandent: Math.round(n * (0.8 + p5 * 0.14)),
  };
}

function repartition(tisseurId: string, n: number): [number, number, number, number, number] {
  const [p5, p4, p3] = profils[tisseurId];
  const c5 = Math.round(n * p5);
  const c4 = Math.min(n - c5, Math.round(n * p4));
  const c3 = Math.min(n - c5 - c4, Math.round(n * p3));
  return [0, n - c5 - c4 - c3, c3, c4, c5];
}

const PUBLIC_UNIV = ["Licence 1", "Licence 2", "Licence 3", "Master 1"];
const CLASSES_LYCEE = ["Terminale S1", "Première S2", "Terminale L", "Seconde 4", "Terminale G", "Première L1", "Terminale S2"];

const parEtab = (id: string) => etablissements.find((e) => e.id === id) as Etablissement;

function historiqueComplet(etab: Etablissement, tisseurId: string, debut: string, avis: number, recueLe: string): EvenementHistorique[] {
  const ref = referents.find((r) => r.id === etab.referentId) as Referent;
  const t = tisseurs.find((x) => x.id === tisseurId) as Tisseur;
  const h: EvenementHistorique[] = [
    { quand: recueLe, quoi: "Demande envoyée à la Fondation", qui: `${ref.affichage}, ${etab.sigle}`, statut: "envoyee" },
    { quand: ajouterHeures(recueLe, 3), quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
    { quand: ajouterHeures(recueLe, 26), quoi: `Proposée à ${t.prenom} ${t.nom}`, qui: "Awa Diop, coordination", statut: "proposee" },
    { quand: ajouterHeures(recueLe, 40), quoi: `${t.prenom} ${t.nom} accepte`, qui: `${t.prenom} ${t.nom}`, statut: "a_confirmer" },
    { quand: ajouterHeures(recueLe, 52), quoi: "Créneau confirmé, session planifiée", qui: `${ref.affichage}, ${etab.sigle}`, statut: "planifiee" },
  ];
  if (avis >= 0) h.push({ quand: ajouterHeures(debut, 2), quoi: "Session tenue, émargement clos", qui: `${ref.affichage}, ${etab.sigle}`, statut: "tenue" });
  if (avis > 0) h.push({ quand: ajouterHeures(debut, 72), quoi: `Bilan clos : ${avis} avis anonymes`, qui: "Awa Diop, coordination", statut: "evaluee" });
  return h;
}

const demandes: Demande[] = [];
const sessions: Session[] = [];

/** Répartition des présents, calculée (et non saisie) : la part de filles varie selon la session, les âges selon le public. */
function profilDe(presents: number, mineurs: boolean, graine: number): ProfilJeunes {
  const femmes = Math.round(presents * (0.44 + ((graine * 37) % 17) / 100));
  const parts: Record<TrancheAge, number> = mineurs
    ? { "11-14": 0.08, "15-17": 0.74, "18-20": 0.18, "21-25": 0, "26+": 0 }
    : { "11-14": 0, "15-17": 0.03, "18-20": 0.52, "21-25": 0.38, "26+": 0.07 };
  const ages = Object.fromEntries(TRANCHES_AGE.map((t) => [t, Math.round(presents * parts[t])])) as Record<TrancheAge, number>;
  // L'arrondi ne doit ni créer ni perdre de jeune : l'écart va à la tranche la plus nombreuse.
  const ecart = presents - TRANCHES_AGE.reduce((x, t) => x + ages[t], 0);
  ages[mineurs ? "15-17" : "18-20"] += ecart;
  return { femmes, ages };
}

function pousserTenue([etabId, tisseurId, theme, jour, h, presents, avis]: Tenue, i: number, id: string) {
  const etab = parEtab(etabId);
  const debut = `${jour}T${h}`;
  const fin = ajouterHeures(debut, 1.5);
  const recueLe = ajouterHeures(`${jour}T08:00`, -24 * 18);
  const t = tisseurs.find((x) => x.id === tisseurId) as Tisseur;
  const mineurs = etab.type !== "universite";
  const publicS = mineurs ? CLASSES_LYCEE[i % CLASSES_LYCEE.length] : PUBLIC_UNIV[i % PUBLIC_UNIV.length];
  // Bilan clos 3 jours après la session : les plus récentes restent « tenues ».
  const evaluee = ajouterHeures(debut, 72) < "2026-11-26T09:00";
  const inscrits = presents + Math.round(presents * 0.12) + 1;
  demandes.push({
    id, origine: mineurs ? "ecole" : "universite", etablissementId: etabId, theme, domaine: t.domaines[0],
    public: publicS, places: inscrits, date: debut, fin, lieu: etab.lieuHabituel,
    precisions: "", documents: [], choix: "fondation", tisseurId, statut: evaluee ? "evaluee" : "tenue",
    suiviPar: "awa", recueLe,
    historique: historiqueComplet(etab, tisseurId, debut, evaluee ? avis : 0, recueLe),
  });
  sessions.push({
    id: `s${id}`, demandeId: id, etablissementId: etabId, tisseurId, theme, debut, fin, lieu: etab.lieuHabituel,
    public: publicS, inscrits, presents, notes: repartition(tisseurId, avis), mineurs, ...ecran2(tisseurId, avis),
    profil: profilDe(presents, mineurs, i + presents),
  });
}

tenues.forEach((t, i) => pousserTenue(t, i, String(100 + i).padStart(4, "0")));

/* ------------------------------------------------------------------ */
/* Sessions planifiées (à venir ce trimestre)                            */
/* ------------------------------------------------------------------ */

type APlanifier = [string, string | null, string, string, string, number, string];
const aVenir: APlanifier[] = [
  ["ugb", "baila", "Droit et insertion : tes premiers contrats", "2026-12-02", "15:00", 80, "Licence 3"],
  ["ism", "rokhaya", "Oser entreprendre au féminin", "2026-12-08", "10:00", 70, "Bachelor 3"],
  // Omar Fall s'est retiré : la session de l'UASZ n'a plus de tisseur (alerte d'annulation tardive).
  ["uasz", null, "Vivre de l'image", "2026-11-27", "10:00", 35, "Licence 2"],
  ["manguiers", "baila", "Le droit au quotidien", "2026-12-03", "11:00", 30, "Première S2"],
  ["manguiers", "khady", "Études de pharmacie, pas à pas", "2026-12-04", "11:00", 24, "Terminale G"],
  ["uadb", "ousmane", "Études de pharmacie, pas à pas", "2026-12-09", "10:00", 30, "Licence 2"],
  ["uidt", "ibrahima", "Créer sa startup tech", "2026-12-11", "16:00", 40, "Licence 3"],
];

function pousserAVenir([etabId, tisseurId, theme, jour, h, places, publicS]: APlanifier, id: string) {
  const etab = parEtab(etabId);
  const debut = `${jour}T${h}`;
  const fin = ajouterHeures(debut, 1.5);
  const recueLe = ajouterHeures(`${jour}T08:00`, -24 * 20);
  const mineurs = etab.type !== "universite";
  const t = tisseurs.find((x) => x.id === (tisseurId ?? "omar")) as Tisseur;
  const historique = historiqueComplet(etab, t.id, debut, -1, recueLe);
  let statut: StatutDemande = "planifiee";
  if (!tisseurId) {
    historique.push({
      quand: "2026-11-25T19:20", quoi: "Omar Fall se retire de la session", qui: "Omar Fall", statut: "en_recherche",
      motif: "Un tournage reporté le retient à Kolda jusqu'au 28 novembre.",
    });
    statut = "en_recherche";
  }
  demandes.push({
    id, origine: mineurs ? "ecole" : "universite", etablissementId: etabId, theme, domaine: t.domaines[0],
    public: publicS, places, date: debut, fin, lieu: etab.lieuHabituel, precisions: "", documents: [],
    choix: "fondation", tisseurId: tisseurId ?? undefined, statut, suiviPar: "awa", recueLe, historique,
  });
  sessions.push({
    id: `s${id}`, demandeId: id, etablissementId: etabId, tisseurId: tisseurId ?? undefined, theme, debut, fin,
    lieu: etab.lieuHabituel, public: publicS, inscrits: mineurs ? places : 0, presents: 0, notes: [0, 0, 0, 0, 0], mineurs,
    avant: 0, apres: 0, etapeDefinie: 0, recommandent: 0,
  });
}

aVenir.forEach((t, k) => pousserAVenir(t, String(100 + tenues.length + k).padStart(4, "0")));

/* ------------------------------------------------------------------ */
/* Demandes en cours, sans session encore                                */
/* ------------------------------------------------------------------ */

demandes.push(
  {
    // La demande de référence de la démo : identique dans tous les écrans.
    id: "0142", origine: "universite", etablissementId: "ugb", theme: "Métiers de la santé", domaine: "sante",
    public: "Une promotion entière, licence 2", places: 40, date: "2026-12-04T15:00", fin: "2026-12-04T16:30",
    lieu: "Amphithéâtre B, campus de Sanar",
    precisions: "Nos étudiants hésitent entre médecine, soins infirmiers et pharmacie. Nous aimerions un regard concret sur le quotidien de ces métiers.",
    documents: ["programme-promotion.pdf"], choix: "fondation", statut: "en_recherche", suiviPar: "awa",
    recueLe: "2026-11-24T08:00",
    historique: [
      { quand: "2026-11-24T08:00", quoi: "Demande envoyée à la Fondation", qui: "Moussa Sarr, UGB", statut: "envoyee" },
      { quand: "2026-11-24T10:00", quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
    ],
  },
  {
    id: "0143", origine: "universite", etablissementId: "uasz", theme: "Atelier CV et entretien", domaine: "rh",
    public: "Licence 3, sciences économiques", places: 35, date: "2026-12-10T09:00", fin: "2026-12-10T11:00",
    lieu: "Salle des conférences, Diabir",
    precisions: "Nos étudiants cherchent leur premier stage. Un atelier pratique, CV en main, serait idéal.",
    documents: [], choix: "fondation", statut: "envoyee", recueLe: "2026-11-25T14:00",
    historique: [{ quand: "2026-11-25T14:00", quoi: "Demande envoyée à la Fondation", qui: "Ousmane Badji, UASZ", statut: "envoyee" }],
  },
  {
    id: "0144", origine: "ecole", etablissementId: "manguiers", theme: "Les métiers de la naissance", domaine: "sante",
    public: "Terminale S1", places: 30, date: "2026-12-08T10:00", fin: "2026-12-08T11:30",
    lieu: "Salle polyvalente du lycée",
    precisions: "Plusieurs élèves pensent aux études de sage-femme. Mme Fall était venue en octobre, les élèves la redemandent.",
    documents: [], choix: "etablissement", tisseurSouhaiteId: "mame", statut: "envoyee", recueLe: "2026-11-26T08:15",
    historique: [{ quand: "2026-11-26T08:15", quoi: "Demande envoyée à la Fondation, avec Mame Diarra Fall souhaitée", qui: "Mme Sow, Les Manguiers", statut: "envoyee" }],
  },
  {
    id: "0145", origine: "universite", etablissementId: "ucad", theme: "Le droit des contrats de stage", domaine: "droit",
    public: "Master 1, droit privé", places: 60, date: "2026-12-12T15:00", fin: "2026-12-12T16:30",
    lieu: "Grand amphithéâtre, Fann", precisions: "Avant la période des stages, nos étudiants veulent comprendre ce qu'ils signent.",
    documents: [], choix: "fondation", tisseurId: "baila", statut: "proposee", suiviPar: "awa", recueLe: "2026-11-20T09:00",
    historique: [
      { quand: "2026-11-20T09:00", quoi: "Demande envoyée à la Fondation", qui: "Fatimata Kane, UCAD", statut: "envoyee" },
      { quand: "2026-11-20T11:00", quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
      { quand: "2026-11-25T10:00", quoi: "Proposée à Baïla Diallo", qui: "Awa Diop, coordination", statut: "proposee" },
    ],
  },
  {
    id: "0146", origine: "universite", etablissementId: "uidt", theme: "Vivre de l'image", domaine: "arts",
    public: "Licence 2, communication", places: 40, date: "2026-12-15T10:00", fin: "2026-12-15T11:30",
    lieu: "Amphithéâtre Senghor", precisions: "", documents: [], choix: "fondation", tisseurId: "omar",
    statut: "a_confirmer", suiviPar: "awa", recueLe: "2026-11-18T09:00",
    historique: [
      { quand: "2026-11-18T09:00", quoi: "Demande envoyée à la Fondation", qui: "Cheikh Mbaye, UIDT", statut: "envoyee" },
      { quand: "2026-11-18T12:00", quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
      { quand: "2026-11-21T09:00", quoi: "Proposée à Omar Fall", qui: "Awa Diop, coordination", statut: "proposee" },
      { quand: "2026-11-23T18:00", quoi: "Omar Fall accepte", qui: "Omar Fall", statut: "a_confirmer" },
    ],
  },
  {
    id: "0150", origine: "universite", etablissementId: "ism", theme: "Le droit des affaires pour entreprendre", domaine: "droit",
    public: "Master 1, entrepreneuriat", places: 50, date: "2026-12-17T15:00", fin: "2026-12-17T16:30",
    lieu: "Auditorium du campus de Dakar",
    precisions: "Nos étudiants préparent leur projet de création d'entreprise. Ils veulent comprendre les statuts, les contrats et les erreurs à éviter.",
    documents: [], choix: "etablissement", tisseurSouhaiteId: "baila", tisseurId: "baila",
    statut: "a_confirmer", suiviPar: "awa", recueLe: "2026-11-19T10:00",
    historique: [
      { quand: "2026-11-19T10:00", quoi: "Demande envoyée à la Fondation, avec Baïla Diallo souhaité", qui: "Mme Lemare, Groupe ISM", statut: "envoyee" },
      { quand: "2026-11-19T14:00", quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
      { quand: "2026-11-20T09:00", quoi: "Proposée à Baïla Diallo", qui: "Awa Diop, coordination", statut: "proposee" },
      { quand: "2026-11-24T18:00", quoi: "Baïla Diallo accepte", qui: "Baïla Diallo", statut: "a_confirmer" },
    ],
  },
  {
    id: "0147", origine: "tisseur", etablissementId: "ucad", theme: "Atelier code pour débutants", domaine: "numerique",
    public: "Étudiants de toutes filières", places: 25, date: "2027-01-16T10:00", fin: "2027-01-16T12:00",
    lieu: "Grand amphithéâtre, Fann",
    precisions: "Ibrahima Ndoye propose un atelier de deux heures pour écrire sa première page web.",
    documents: [], choix: "etablissement", tisseurSouhaiteId: "ibrahima", statut: "envoyee", recueLe: "2026-11-23T20:00",
    historique: [{ quand: "2026-11-23T20:00", quoi: "Proposition d'intervention envoyée à la Fondation", qui: "Ibrahima Ndoye", statut: "envoyee" }],
  },
  {
    id: "0148", origine: "universite", etablissementId: "ugb", theme: "Forum des métiers du droit", domaine: "droit",
    public: "Licence 3, droit", places: 80, date: "2026-11-27T15:00", fin: "2026-11-27T17:00",
    lieu: "Amphithéâtre B, campus de Sanar", precisions: "", documents: [], choix: "fondation", statut: "annulee",
    suiviPar: "awa", recueLe: "2026-11-05T09:00", motifAnnulation: "Les examens de la licence 3 ont été avancés d'une semaine.",
    historique: [
      { quand: "2026-11-05T09:00", quoi: "Demande envoyée à la Fondation", qui: "Moussa Sarr, UGB", statut: "envoyee" },
      { quand: "2026-11-05T11:00", quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
      { quand: "2026-11-12T16:00", quoi: "Demande annulée par l'université", qui: "Moussa Sarr, UGB", statut: "annulee", motif: "Les examens de la licence 3 ont été avancés d'une semaine." },
    ],
  },
  {
    id: "0149", origine: "universite", etablissementId: "uadb", theme: "Premier contrat : vos droits", domaine: "droit",
    public: "Licence 3, toutes filières", places: 30, date: "2026-12-14T10:00", fin: "2026-12-14T11:30",
    lieu: "Amphithéâtre 1, campus de Bambey", precisions: "", documents: [], choix: "fondation", tisseurId: "baila",
    statut: "proposee", suiviPar: "awa", recueLe: "2026-11-22T09:00",
    historique: [
      { quand: "2026-11-22T09:00", quoi: "Demande envoyée à la Fondation", qui: "Ndèye Faye, UADB", statut: "envoyee" },
      { quand: "2026-11-22T10:30", quoi: "Prise en charge", qui: "Awa Diop, coordination", statut: "en_recherche" },
      { quand: "2026-11-24T15:00", quoi: "Proposée à Baïla Diallo", qui: "Awa Diop, coordination", statut: "proposee" },
    ],
  },
);

/* ------------------------------------------------------------------ */
/* Paroles des jeunes (anonymes, jamais reliées à un nom)                */
/* ------------------------------------------------------------------ */

const phrases: Phrase[] = [
  { sessionId: "s0100", texte: "J'ai compris que la santé, ce n'est pas que médecin. Il y a vingt métiers que je ne connaissais pas." },
  { sessionId: "s0106", texte: "Elle nous a raconté sa première garde. J'ai eu envie, pour de vrai." },
  { sessionId: "s0101", texte: "Je ne signerai plus jamais un contrat sans lire la période d'essai." },
  { sessionId: "s0102", texte: "Mon CV tenait sur trois pages. Maintenant il tient sur une, et il dit qui je suis." },
  { sessionId: "s0107", texte: "Elle nous a parlé comme à des adultes." },
  { sessionId: "s0104", texte: "Je pensais que le code, ce n'était pas pour moi. J'ai écrit ma première ligne hier soir." },
  { sessionId: "s0105", texte: "Il nous a montré qu'on peut vivre de ce qu'on aime, si on s'organise." },
  { sessionId: "s0111", texte: "Ouvrir sa pharmacie, je ne savais même pas que c'était possible si jeune." },
  { sessionId: "s0110", texte: "Les cas pratiques de contrats étaient utiles. On repart avec des réflexes." },
  { sessionId: "s0128", texte: "Je veux devenir sage-femme. Maintenant je sais par où commencer." },
  { sessionId: "s0129", texte: "Je n'ai plus peur de l'entretien de stage." },
  { sessionId: "s0134", texte: "Elle nous a appris à parler de nos qualités sans avoir honte." },
  { sessionId: "s0117", texte: "Trois d'entre nous veulent créer une association de développeurs sur le campus." },
  { sessionId: "s0120", texte: "Je viens de Ziguinchor et je peux faire ce métier ici. C'est ça que j'ai retenu." },
];

/* ------------------------------------------------------------------ */
/* Alertes de supervision                                               */
/* ------------------------------------------------------------------ */

const alertes: Alerte[] = [
  {
    id: "al-0137", type: "annulation_tardive", demandeId: "0137", creeLe: "2026-11-25T19:20",
    detail: "Omar Fall se retire moins de 48 h avant la session. Motif : un tournage reporté le retient à Kolda.",
  },
  {
    id: "al-0142", type: "sans_tisseur", demandeId: "0142", creeLe: "2026-11-26T08:00",
    detail: "Aucun tisseur proposé à 48 h de l'échéance de réponse promise à l'université.",
  },
  {
    id: "al-0149", type: "relance", demandeId: "0149", creeLe: "2026-11-26T07:00",
    detail: "Baïla Diallo n'a pas encore répondu à la proposition envoyée lundi.",
  },
  {
    id: "al-0133", type: "absence", demandeId: "0133", creeLe: "2026-11-11T12:00",
    detail: "Omar Fall est arrivé avec quarante minutes de retard, l'école a prévenu la Fondation.",
    resolueLe: "2026-11-11T15:00", resolution: "Pape Lo a appelé le tisseur et rassuré l'école. Session tenue jusqu'au bout.",
  },
  {
    id: "al-0118", type: "relance", demandeId: "0118", creeLe: "2026-10-01T09:00",
    detail: "Rokhaya Gueye n'avait pas répondu sous 48 h.", resolueLe: "2026-10-01T14:00",
    resolution: "Rokhaya Gueye a accepté après un appel.",
  },
];

/* ------------------------------------------------------------------ */
/* Notifications (la cloche compte celles qui ne sont pas lues)          */
/* ------------------------------------------------------------------ */

const notifications: Notification[] = [
  // Fondation
  { id: "nf1", espace: "fondation", categorie: "demandes", quand: "2026-11-26T08:15", texte: "**Lycée Les Manguiers** a envoyé une demande : les métiers de la naissance, 30 élèves, 8 décembre.", lien: "/fondation/demandes/0144", lue: false, demandeId: "0144" },
  { id: "nf2", espace: "fondation", categorie: "sessions", quand: "2026-11-25T19:20", texte: "**Omar Fall** se retire de la session de l'UASZ du vendredi 27 novembre. Un tisseur est à trouver.", lien: "/fondation/demandes/0137", lue: false, demandeId: "0137" },
  { id: "nf3", espace: "fondation", categorie: "comptes", quand: "2026-11-25T17:00", texte: "**Collège Les Filaos** a activé son compte. Il attend votre validation.", lien: "/fondation/reseau/validations", lue: false },
  { id: "nf4", espace: "fondation", categorie: "comptes", quand: "2026-11-25T09:30", texte: "**Mamadou Diallo**, infirmier chef, a envoyé sa candidature de tisseur.", lien: "/fondation/intervenants/mamadou-diallo", lue: false },
  { id: "nf5", espace: "fondation", categorie: "demandes", quand: "2026-11-24T08:00", texte: "**UGB** a envoyé une demande : métiers de la santé, 40 étudiants, 4 décembre.", lien: "/fondation/demandes/0142", lue: true, demandeId: "0142" },
  { id: "nf6", espace: "fondation", categorie: "avis", quand: "2026-11-25T14:00", texte: "**13 avis** reçus après la session de Rokhaya Gueye au lycée Les Manguiers.", lien: "/fondation/evaluations", lue: true },
  { id: "nf7", espace: "fondation", categorie: "sessions", quand: "2026-11-23T18:00", texte: "**Omar Fall** accepte la demande de l'UIDT. L'université doit confirmer le créneau.", lien: "/fondation/demandes/0146", lue: true, demandeId: "0146" },
  // Établissements : Groupe ISM (Mme Lemare), UGB (Moussa Sarr), lycée Les Manguiers (Mme Sow)
  { id: "nism1", espace: "etablissement", etablissementId: "ism", categorie: "sessions", quand: "2026-11-24T18:00", texte: "**Baïla Diallo** a dit oui pour « Le droit des affaires pour entreprendre », le 17 décembre. Il ne vous reste qu'à confirmer le créneau.", lien: "/etablissement/demandes/0150", lue: false, demandeId: "0150" },
  { id: "nism2", espace: "etablissement", etablissementId: "ism", categorie: "avis", quand: "2026-11-25T09:00", texte: "Le bilan du panel d'**Ibrahima Ndoye** est prêt : 64 étudiants présents, 33 avis.", lien: "/etablissement/evaluations", lue: false },
  { id: "nism3", espace: "etablissement", etablissementId: "ism", categorie: "sessions", quand: "2026-11-23T10:00", texte: "Rappel : « Oser entreprendre au féminin » avec **Rokhaya Gueye**, le mardi 8 décembre à 10 h.", lien: "/etablissement/sessions", lue: true },
  { id: "nu1", espace: "etablissement", etablissementId: "ugb", categorie: "demandes", quand: "2026-11-24T10:00", texte: "**Awa Diop** a pris en charge votre demande 0142, métiers de la santé. Elle cherche le bon tisseur.", lien: "/etablissement/demandes/0142", lue: false, demandeId: "0142" },
  { id: "nu2", espace: "etablissement", etablissementId: "ugb", categorie: "avis", quand: "2026-11-23T15:00", texte: "Le bilan de la session de **Rokhaya Gueye** est prêt : 45 étudiants présents, 24 avis.", lien: "/etablissement/evaluations", lue: false },
  { id: "nu3", espace: "etablissement", etablissementId: "ugb", categorie: "sessions", quand: "2026-11-20T09:00", texte: "Rappel : session « Réussir son premier entretien » le vendredi 20 novembre à 15 h, amphithéâtre B.", lien: "/etablissement/sessions", lue: true },
  { id: "ne1", espace: "etablissement", etablissementId: "manguiers", categorie: "sessions", quand: "2026-11-26T07:30", texte: "**Baïla Diallo** a confirmé la session du jeudi 3 décembre avec la Première S2.", lien: "/etablissement/sessions", lue: false },
  { id: "ne2", espace: "etablissement", etablissementId: "manguiers", categorie: "demandes", quand: "2026-11-26T08:15", texte: "Votre demande « Les métiers de la naissance » est bien arrivée. **Awa** vous répond sous 48 h.", lien: "/etablissement/demandes/0144", lue: false, demandeId: "0144" },
  { id: "ne3", espace: "etablissement", etablissementId: "manguiers", categorie: "avis", quand: "2026-11-25T16:00", texte: "Vos élèves ont donné 4,9 sur 5 à **Rokhaya Gueye**.", lien: "/etablissement/suivi", lue: true },
  // Intervenant (Baïla Diallo)
  { id: "ni1", espace: "intervenant", categorie: "demandes", quand: "2026-11-25T10:00", texte: "La Fondation vous propose une session à l'**UCAD** : le droit des contrats de stage, 12 décembre.", lien: "/intervenant/propositions", lue: false, demandeId: "0145" },
  { id: "ni2", espace: "intervenant", categorie: "demandes", quand: "2026-11-24T15:00", texte: "La Fondation vous propose une session à l'**UADB** : premier contrat, vos droits, 14 décembre.", lien: "/intervenant/propositions", lue: false, demandeId: "0149" },
  { id: "ni3", espace: "intervenant", categorie: "avis", quand: "2026-11-21T10:00", texte: "**15 étudiants** de l'UIDT vous ont laissé un avis. Ce qu'ils retiennent de vous vous attend.", lien: "/intervenant/sessions", lue: true },
];

const journal: EntreeJournal[] = [
  { quand: "2026-11-26T08:20", qui: "Awa Diop", quoi: "a ouvert la demande 0144 du lycée Les Manguiers" },
  { quand: "2026-11-25T19:30", qui: "Awa Diop", quoi: "a reçu le retrait d'Omar Fall pour la demande 0137" },
  { quand: "2026-11-25T10:00", qui: "Awa Diop", quoi: "a proposé Baïla Diallo pour la demande 0145" },
  { quand: "2026-11-24T10:00", qui: "Awa Diop", quoi: "a pris en charge la demande 0142 de l'UGB" },
  { quand: "2026-11-24T11:00", qui: "Pape Lo", quoi: "a fait l'entretien de Fatou Sow" },
  { quand: "2026-11-23T09:00", qui: "Samirath Ndiaye", quoi: "a invité le collège Les Filaos" },
];

/* ------------------------------------------------------------------ */
/* Élèves du lycée Les Manguiers (prénom, nom, classe, filière visée)    */
/* ------------------------------------------------------------------ */

const PRENOMS = ["Awa", "Moussa", "Seynabou", "Ibrahima", "Fatou", "Omar", "Aminata", "Cheikh", "Mariama", "Abdou", "Khadija", "Mamadou", "Ndèye", "Pape", "Coumba", "Lamine", "Rama", "Babacar", "Astou", "Serigne", "Aïssatou", "Modou", "Bineta", "Ousseynou"];
const NOMS = ["Ndiaye", "Faye", "Diouf", "Ba", "Guèye", "Sow", "Diallo", "Sarr", "Fall", "Mbaye", "Ndoye", "Sy", "Cissé", "Kane", "Thiam", "Seck", "Diop", "Camara", "Gaye", "Niang"];
const CLASSES = ["Seconde 4", "Seconde C", "Première S2", "Première L1", "Terminale S1", "Terminale S2", "Terminale L", "Terminale G"];
const FILIERES = ["Médecine", "Droit", "Ingénierie", "Numérique", "Pharmacie", "Gestion", "Sage-femme", "Arts", "Pas encore décidé"];

const eleves = Array.from({ length: 212 }, (_, i) => ({
  id: `el-${i + 1}`,
  prenom: PRENOMS[(i * 7) % PRENOMS.length],
  nom: NOMS[(i * 11 + 3) % NOMS.length],
  classe: CLASSES[i % CLASSES.length],
  filiere: FILIERES[(i * 5) % FILIERES.length],
  // Autorisation parentale recueillie par l'école ; sans elle, l'élève n'est compté que dans l'effectif.
  autorisation: i % 9 !== 4,
  photos: i % 3 === 0,
  sessions: (i * 13) % 4,
}));

/* ------------------------------------------------------------------ */
/* Messages : un fil par demande, la Fondation au milieu                 */
/* ------------------------------------------------------------------ */

const messages: Message[] = [
  {
    id: "msg-0144-1", quand: "2026-11-26T08:20", de: "Mme Sow, Les Manguiers", a: "Awa Diop", demandeId: "0144",
    auteur: "etablissement", auteurId: "manguiers", destinataire: "fondation", lu: false,
    texte: "Bonjour Awa, les élèves de Terminale S1 ont déjà préparé leurs questions pour Mme Fall. Si le 8 décembre ne lui convient pas, le 10 au matin est aussi possible pour nous.",
  },
  {
    id: "msg-0145-1", quand: "2026-11-25T12:30", de: "Baïla Diallo", a: "Awa Diop", demandeId: "0145",
    auteur: "tisseur", auteurId: "baila", destinataire: "fondation", lu: true,
    texte: "Bonjour Awa, merci pour cette proposition. Savez-vous si les étudiants ont déjà signé des conventions de stage ? Cela m'aide à choisir mes cas pratiques.",
  },
];

/* ------------------------------------------------------------------ */
/* Modèles des messages automatiques                                    */
/* ------------------------------------------------------------------ */

// Règle (décision 3) : jamais de SMS ni de WhatsApp vers un mineur ou un parent.
// Les rappels aux élèves passent par l'école ; pas de relance à 3 mois pour les mineurs.
const modeles: ModeleMessage[] = [
  {
    id: "demande_recue-email", evenement: "demande_recue", canal: "email", destinataire: "etablissement", actif: true,
    objet: "Votre demande « {theme} » est bien arrivée",
    texte: "Bonjour {prenom}, merci d'ouvrir des portes à vos jeunes. Votre demande « {theme} » du {date} est bien arrivée à la Fondation. {contact} la prend en charge sous 24 h et vous répond sous 72 h. Suivre la demande : {lien}",
  },
  {
    id: "prise_en_charge-email", evenement: "prise_en_charge", canal: "email", destinataire: "etablissement", actif: true,
    objet: "{contact} s'occupe de votre demande",
    texte: "Bonjour {prenom}, {contact} a pris en charge votre demande « {theme} ». Elle cherche le tisseur le plus juste pour {etablissement}. Vous découvrirez son visage dès qu'il aura dit oui. {lien}",
  },
  {
    id: "proposition_tisseur-email", evenement: "proposition_tisseur", canal: "email", destinataire: "tisseur", actif: true,
    objet: "{etablissement} a besoin de vous le {date}",
    texte: "Bonjour {prenom}, la Fondation vous propose une session à {etablissement} : « {theme} », le {date} à {heure}, {lieu}. Un oui ou un non nous aide autant. Répondre : {lien}",
  },
  {
    id: "proposition_tisseur-sms", evenement: "proposition_tisseur", canal: "sms", destinataire: "tisseur", actif: true,
    texte: "Fondation M : une session vous attend à {etablissement} le {date}. Répondez sur votre espace : {lien}",
  },
  {
    id: "acceptation-email", evenement: "acceptation", canal: "email", destinataire: "etablissement", actif: true,
    objet: "{tisseur} a dit oui pour « {theme} »",
    texte: "Bonjour {prenom}, bonne nouvelle : {tisseur} accepte de venir pour « {theme} » le {date}. Il vous reste à confirmer le créneau : {lien}",
  },
  {
    id: "confirmation_creneau-email", evenement: "confirmation_creneau", canal: "email", destinataire: "tisseur", actif: true,
    objet: "C'est confirmé : {etablissement}, le {date}",
    texte: "Bonjour {prenom}, {etablissement} confirme votre venue le {date} à {heure}, {lieu}. Merci pour votre engagement au quotidien. Préparer la session : {lien}",
  },
  {
    id: "confirmation_creneau-whatsapp", evenement: "confirmation_creneau", canal: "whatsapp", destinataire: "tisseur", actif: false,
    texte: "Fondation M : {etablissement} confirme votre venue le {date} à {heure}. Merci {prenom} !",
  },
  {
    id: "rappel_j2-email-ecole", evenement: "rappel_j2", canal: "email", destinataire: "eleves_par_ecole", actif: true,
    objet: "Dans deux jours : « {theme} » avec vos élèves",
    texte: "Bonjour {prenom}, la session « {theme} » a lieu le {date} à {heure}, {lieu}. Merci de rappeler la rencontre à vos élèves et de préparer la feuille de présence. Un adulte de l'école reste présent. La convocation à remettre : {lien}",
  },
  {
    id: "rappel_j2-email-etab", evenement: "rappel_j2", canal: "email", destinataire: "etablissement", actif: true,
    objet: "Dans deux jours : « {theme} »",
    texte: "Bonjour {prenom}, la session « {theme} » avec {tisseur} a lieu le {date} à {heure}, {lieu}. Le lien d'émargement est prêt à partager à vos étudiants : {lien}",
  },
  {
    id: "rappel_j2-sms", evenement: "rappel_j2", canal: "sms", destinataire: "tisseur", actif: true,
    texte: "Fondation M : rappel, session « {theme} » le {date} à {heure}, {lieu}. Les jeunes vous attendent.",
  },
  {
    id: "annulation-email", evenement: "annulation", canal: "email", destinataire: "etablissement", actif: true,
    objet: "La session « {theme} » est annulée",
    texte: "Bonjour {prenom}, la session « {theme} » du {date} est annulée. Motif : {motif} La Fondation revient vers vous pour une nouvelle date. {contact}, Fondation M.",
  },
  {
    id: "annulation-sms", evenement: "annulation", canal: "sms", destinataire: "tisseur", actif: true,
    texte: "Fondation M : la session du {date} à {etablissement} est annulée. Motif : {motif} Merci de votre compréhension.",
  },
  {
    id: "remerciement-email", evenement: "remerciement", canal: "email", destinataire: "tisseur", actif: true,
    objet: "Merci {prenom}, voici ce que les jeunes retiennent de vous",
    texte: "Bonjour {prenom}, merci d'avoir rencontré les jeunes de {etablissement} le {date}. Leurs avis anonymes vous attendent sur votre espace : {lien}",
  },
  {
    id: "invitation_etablissement-email", evenement: "invitation_etablissement", canal: "email", destinataire: "etablissement", actif: true,
    objet: "{etablissement} rejoint Les tisseurs de destins",
    texte: "Bonjour {prenom}, la Fondation M vous invite à ouvrir l'espace de {etablissement} sur la plateforme Les tisseurs de destins. Activer votre compte : {lien} Ce lien est personnel et valable 7 jours.",
  },
  {
    id: "invitation_partenaire-email", evenement: "invitation_partenaire", canal: "email", destinataire: "partenaire", actif: true,
    objet: "Suivez l'impact de votre soutien",
    texte: "Bonjour {prenom}, merci de tisser avec nous. La Fondation M vous invite à suivre l'impact de votre soutien sur la plateforme : {lien} Ce lien est personnel et valable 7 jours.",
  },
];

const prefsDefaut: Preferences = { plateforme: true, email: true, sms: false, whatsapp: false, resume: "immediat" };
const preferences: Record<EspaceNotif, Preferences> = {
  fondation: { ...prefsDefaut, resume: "quotidien" },
  etablissement: { ...prefsDefaut },
  intervenant: { ...prefsDefaut, sms: true },
};

/* Mécènes et partenaires financiers                                    */
/* ------------------------------------------------------------------ */

const bailleurs: Bailleur[] = [
  {
    // Persona du mécène (note de cadrage) : il veut voir où va son soutien, et passer saluer les jeunes.
    id: "diaw", nom: "Amadou Diaw", type: "individuel",
    contact: { prenom: "Amadou", nom: "Diaw", fonction: "Mécène, président fondateur du Groupe ISM", email: "amadou.diaw@fondation-m.demo.sn" },
    statut: "actif", inviteLe: "2026-09-01T09:00", activeLe: "2026-09-01T09:30", invitePar: "Samirath Ndiaye",
    interets: ["jeunes", "parite", "ages", "terrain"],
    programmes: [
      {
        id: "saint-louis", nom: "Ouvrir des portes à Saint-Louis", domaines: [], etablissements: ["ugb"], annee: 2026, statut: "en_cours",
        objectifSessions: 10, engage: 15_000_000, utilise: 9_800_000,
        repartition: [{ poste: "Transport des tisseurs", part: 0.5 }, { poste: "Accueil des sessions", part: 0.3 }, { poste: "Coordination", part: 0.2 }],
      },
      {
        id: "lyceens-dakar", nom: "Lycéens de Dakar", domaines: [], etablissements: ["manguiers"], annee: 2026, statut: "en_cours",
        objectifSessions: 8, engage: 6_000_000, utilise: 3_900_000,
        repartition: [{ poste: "Transport des tisseurs", part: 0.4 }, { poste: "Supports pour les élèves", part: 0.35 }, { poste: "Coordination", part: 0.25 }],
      },
    ],
  },
  {
    id: "teranga", nom: "Fonds Teranga", type: "fondation",
    contact: { prenom: "Binta", nom: "Sall", fonction: "Chargée de programmes", email: "binta.sall@fonds-teranga.demo.sn" },
    statut: "actif", inviteLe: "2026-09-20T10:00", activeLe: "2026-09-22T09:30", invitePar: "Samirath Ndiaye",
    programmes: [
      {
        id: "sante", nom: "Santé et orientation", domaines: ["sante"], annee: 2026, statut: "en_cours", objectifSessions: 20,
        engage: 25_000_000, utilise: 18_400_000,
        repartition: [{ poste: "Logistique", part: 0.45 }, { poste: "Coordination", part: 0.35 }, { poste: "Outils", part: 0.2 }],
      },
      {
        id: "numerique", nom: "Numérique pour tous", domaines: ["numerique"], annee: 2026, statut: "en_cours", objectifSessions: 12,
        engage: 12_000_000, utilise: 5_100_000,
        repartition: [{ poste: "Logistique", part: 0.5 }, { poste: "Coordination", part: 0.3 }, { poste: "Outils", part: 0.2 }],
      },
      {
        id: "insertion-2025", nom: "Insertion 2025", domaines: ["rh", "droit"], annee: 2025, statut: "termine", objectifSessions: 10,
        engage: 8_000_000, utilise: 8_000_000,
        repartition: [{ poste: "Logistique", part: 0.4 }, { poste: "Coordination", part: 0.4 }, { poste: "Outils", part: 0.2 }],
      },
    ],
  },
];

const demandesBailleurs: DemandeBailleur[] = [
  {
    id: "db-1", bailleurId: "teranga", sujet: "fonds", titre: "Usage des fonds du T3", programme: "Santé et orientation",
    message: "Pourriez-vous nous détailler les dépenses logistiques du troisième trimestre ?", recueLe: "2026-11-18T10:00",
    statut: "repondue", reponduLe: "2026-11-19T16:00",
    reponse: "Le détail est joint au rapport du trimestre 3 : transport des tisseurs, location de salles et impression des supports.",
  },
  {
    id: "db-2", bailleurId: "teranga", sujet: "visite", titre: "Visite de terrain", programme: "Santé et orientation",
    message: "Nous aimerions assister à la session du 2 décembre à l'UGB.", recueLe: "2026-11-23T11:00", statut: "en_cours",
  },
  {
    id: "db-3", bailleurId: "teranga", sujet: "financer", titre: "Financer un nouveau programme", programme: "Entrepreneuriat féminin 2027",
    message: "Le conseil du Fonds souhaite étudier un programme dédié à l'entrepreneuriat des jeunes femmes en 2027.", recueLe: "2026-11-25T15:00",
    statut: "nouvelle",
  },
];

export function mondeInitial(): Monde {
  // Copie profonde : l'état de la démo peut évoluer sans toucher à la source.
  return structuredClone({
    etablissements,
    referents,
    equipe,
    tisseurs,
    demandes,
    sessions,
    phrases,
    alertes,
    notifications,
    journal,
    messages,
    modeles,
    preferences,
    rapports: [
      { id: "r-2026-t3", titre: "Trimestre 3, 2026", perimetre: "Santé et orientation", texte: "Premier trimestre du pilote : les tisseurs de destins ont rencontré les étudiants de cinq universités.", publieLe: "2026-10-10T10:00", pour: "Fonds Teranga", bailleurId: "teranga", jeunes: 512, presence: 0.86, note: 4.5 },
      { id: "r-2025", titre: "Bilan 2025", perimetre: "Insertion", texte: "L'année de préfiguration du programme.", publieLe: "2026-01-15T10:00", pour: "Fonds Teranga", bailleurId: "teranga", jeunes: 230, presence: 0.84, note: 4.4 },
    ] as Rapport[],
    eleves,
    bailleurs,
    demandesBailleurs,
    parametres: { canaux: { email: true, sms: true, whatsapp: true, assistant: true } } as Parametres,
  });
}
