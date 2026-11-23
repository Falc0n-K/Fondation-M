// Données de démonstration reprises des maquettes.
// Elles seront remplacées par Supabase : seules les fonctions de lib/data.ts les lisent.
import type { Espace, Intervenant, Statut, Utilisateur } from "@/lib/types";

export const utilisateurs: Record<Espace, Utilisateur> = {
  fondation: {
    prenom: "Awa",
    nom: "Diop",
    initiales: "AD",
    fonction: "Coordination",
    role: "fondation_coordination",
  },
  ecole: {
    prenom: "Mme",
    nom: "Lemare",
    initiales: "ML",
    fonction: "Référente orientation",
    role: "ecole",
  },
  universite: {
    prenom: "Moussa",
    nom: "Sarr",
    initiales: "UG",
    fonction: "Université Gaston Berger",
    role: "universite",
  },
  intervenant: {
    prenom: "Baïla",
    nom: "Diallo",
    initiales: "BD",
    fonction: "Tisseur de destin",
    role: "intervenant",
    photo: "/images/intervenants/baila.jpg",
  },
  bailleur: {
    prenom: "Binta",
    nom: "Sall",
    initiales: "BS",
    fonction: "Fonds Teranga (exemple)",
    role: "bailleur",
  },
  entreprise: {
    prenom: "Fatou",
    nom: "Kane",
    initiales: "FK",
    fonction: "Teranga Digital (exemple)",
    role: "entreprise",
  },
};

// Notifications non lues affichées dans la cloche de chaque espace (maquettes).
export const notificationsNonLues: Record<Espace, number> = {
  fondation: 5,
  universite: 3,
  intervenant: 2,
  ecole: 2,
  bailleur: 1,
  entreprise: 1,
};

export const intervenants: Intervenant[] = [
  { id: "mame", prenom: "Mame Diarra", nom: "Fall", nomCourt: "Mame Fall", metier: "Sage-femme", photo: "/images/intervenants/mame.jpg", disponibilite: "Libre mar." },
  { id: "baila", prenom: "Baïla", nom: "Diallo", nomCourt: "Baïla Diallo", metier: "Juriste", photo: "/images/intervenants/baila.jpg", disponibilite: "Libre jeu." },
  { id: "rokhaya", prenom: "Rokhaya", nom: "Gueye", nomCourt: "Rokhaya Gueye", metier: "DRH", photo: "/images/intervenants/rokhaya.jpg", disponibilite: "Libre ven." },
  { id: "khady", prenom: "Khady", nom: "Ba", nomCourt: "Khady Ba", metier: "Pharmacienne", photo: "/images/intervenants/khady.jpg", disponibilite: "Visio" },
  { id: "ousmane", prenom: "Ousmane", nom: "Sy", nomCourt: "Ousmane Sy", metier: "Pharmacien", photo: "/images/intervenants/ousmane.jpg", disponibilite: "Libre lun." },
  { id: "ibrahima", prenom: "Ibrahima", nom: "Ndoye", nomCourt: "Ibrahima Ndoye", metier: "Développeur", photo: "/images/intervenants/ibrahima.jpg", disponibilite: "Visio" },
  { id: "omar", prenom: "Omar", nom: "Fall", nomCourt: "Omar Fall", metier: "Photographe", photo: "/images/intervenants/omar.jpg", disponibilite: "Libre mer." },
];

export const tableauFondation = {
  demandesATraiter: 7,
  notificationsNonLues: 5,
  urgences: [
    { libelle: "UGB", statut: "alerte" as Statut, detail: "Dans 6 h" },
    { libelle: "Intervenant", statut: "doux" as Statut, detail: "Rappel 48 h" },
    { libelle: "Session 4 déc.", statut: "doux" as Statut, detail: "Présence" },
  ],
  dernieresDemandes: [
    { sigle: "UGB", initiales: "UG", teinte: "", theme: "Métiers de la santé", statut: "alerte" as Statut, libelleStatut: "Nouvelle" },
    { sigle: "UCAD", initiales: "UC", teinte: "t", theme: "Panel entrepreneuriat", statut: "doux" as Statut, libelleStatut: "En attente" },
    { sigle: "UASZ", initiales: "UA", teinte: "j", theme: "Atelier CV et entretien", statut: "alerte" as Statut, libelleStatut: "À traiter" },
    { sigle: "UADB", initiales: "UB", teinte: "", theme: "Orientation après la licence", statut: "ok" as Statut, libelleStatut: "Confirmée" },
    { sigle: "UT", initiales: "UT", teinte: "t", theme: "Conférence numérique", statut: "ok" as Statut, libelleStatut: "Confirmée" },
  ],
  delai: { pourcentage: 79, confirmees: 24, enAttente: 8, annulees: 3 },
  demandesParJour: [
    { jour: "Lu", valeur: 12, couleur: "#bcacce" },
    { jour: "Ma", valeur: 8, couleur: "#23003f" },
    { jour: "Me", valeur: 22, couleur: "#bcacce" },
    { jour: "Je", valeur: 15, couleur: "#ece6f3" },
    { jour: "Ve", valeur: 31, couleur: "#c9400c" },
  ],
  jeunesParSemaine: [
    { semaine: "15/10", valeur: 40 },
    { semaine: "22/10", valeur: 55 },
    { semaine: "29/10", valeur: 48 },
    { semaine: "05/11", valeur: 80 },
    { semaine: "12/11", valeur: 105 },
  ],
};

export const tableauEcole = {
  etablissement: "Lycée [exemple], Dakar",
  elevesCeMois: 86,
  notificationsNonLues: 2,
  tisseurDuMois: {
    intervenantId: "mame",
    titre: "Mame Diarra Fall, sage-femme à Rao",
    citation:
      "Une élève m'a écrit qu'elle avait choisi la filière santé après notre rencontre. C'est pour ça que je reviens.",
    rencontres: 3,
    eleves: 96,
    note: "4,9",
  },
  activite: [
    { intervenantId: "baila", initiales: null, texte: "a confirmé le rendez-vous du jeudi 3 décembre avec la 1re S2.", auteur: "Baïla Diallo", quand: "Il y a 20 min" },
    { intervenantId: null, initiales: "AN", texte: "a préparé ses deux questions pour Rokhaya Gueye.", auteur: "Awa, Terminale L", quand: "Il y a 1 h · élève" },
    { intervenantId: "khady", initiales: null, texte: "a déposé un support : « Les études de pharmacie, pas à pas ».", auteur: "Khady Ba", quand: "Il y a 3 h" },
    { intervenantId: "rokhaya", initiales: null, texte: "a reçu 4,9 sur 5 de vos élèves. « Elle nous a parlé comme à des adultes. »", auteur: "Rokhaya Gueye", quand: "Hier" },
    { intervenantId: "ibrahima", initiales: null, texte: "rejoint les tisseurs : développeur et fondateur d'une jeune pousse.", auteur: "Ibrahima Ndoye", quand: "Hier · nouveau" },
  ],
  chiffres: [
    { valeur: "212", libelle: "élèves accompagnés cette année" },
    { valeur: "14", libelle: "rendez-vous ce trimestre" },
    { valeur: "91 %", libelle: "de présence réelle" },
    { valeur: "4,7", libelle: "sur 5, la note de vos élèves" },
  ],
};
