// Le moteur : toutes les règles et tous les calculs, sur un Monde donné.
// Fonctions pures, partagées par le serveur (lib/data.ts) et l'état de démo du navigateur
// (lib/demo/etat.tsx). Aucun écran ne calcule ni ne recopie un chiffre lui-même.
import { ajouterHeures, estPasse, heure, jourLong, MAINTENANT, nombre, semaine, trimestre, versMs } from "@/lib/dates";
import type {
  Alerte,
  Canal,
  DestinataireModele,
  EvenementModele,
  Message,
  ModeleMessage,
  Demande,
  DemandeBailleur,
  Domaine,
  Etablissement,
  MembreFondation,
  Monde,
  Notification,
  EspaceNotif,
  Programme,
  Referent,
  Session,
  Teinte,
  Tisseur,
  TrancheAge,
} from "@/lib/demo/monde";
import { TRANCHES_AGE } from "@/lib/demo/monde";
import { A_TRAITER, EN_ATTENTE, statut, STATUTS, type StatutDemande } from "@/lib/statuts";

export const TRIMESTRE_COURANT = trimestre(MAINTENANT);

/* ---------------------------- Accès simples ---------------------------- */

export const etablissement = (m: Monde, id: string) => m.etablissements.find((e) => e.id === id) as Etablissement;
export const referent = (m: Monde, id: string) => m.referents.find((r) => r.id === id) as Referent;
export const referentDe = (m: Monde, etabId: string) => referent(m, etablissement(m, etabId).referentId);
export const tisseur = (m: Monde, id: string | undefined) => m.tisseurs.find((t) => t.id === id);
export const membre = (m: Monde, id: string | undefined) => m.equipe.find((p) => p.id === id);
export const demande = (m: Monde, id: string) => m.demandes.find((d) => d.id === id);
export const sessionDe = (m: Monde, demandeId: string) => m.sessions.find((s) => s.demandeId === demandeId);
export const session = (m: Monde, id: string) => m.sessions.find((s) => s.id === id);

export const nomComplet = (p: { prenom: string; nom: string }) => `${p.prenom} ${p.nom}`;
export const initiales = (p: { prenom: string; nom: string }) =>
  (p.prenom.split(/[\s-]/)[0][0] + p.nom[0]).toUpperCase();
export const initialesEtab = (e: Etablissement) =>
  e.sigle.replace(/^Les /, "").slice(0, 2).toUpperCase();

/** La personne de la Fondation qui suit les établissements et les tisseurs (contact nommé). */
export const contactFondation = (m: Monde) => membre(m, "awa") as MembreFondation;

export const tisseursValides = (m: Monde) => m.tisseurs.filter((t) => t.statut === "valide");

/* ------------------------------ Statistiques ------------------------------ */

export const nbAvis = (s: Pick<Session, "notes">) => s.notes.reduce((a, b) => a + b, 0);
export const sommeNotes = (s: Pick<Session, "notes">) => s.notes.reduce((a, n, i) => a + n * (i + 1), 0);

export function noteMoyenne(sessions: Pick<Session, "notes">[]): number {
  const n = sessions.reduce((a, s) => a + nbAvis(s), 0);
  return n ? sessions.reduce((a, s) => a + sommeNotes(s), 0) / n : 0;
}

export const sessionTenue = (s: Session) => estPasse(s.fin) && s.presents > 0;

/** Sessions d'un trimestre, hors annulées : tenues et planifiées. */
export function sessionsDuTrimestre(m: Monde, t = TRIMESTRE_COURANT) {
  return m.sessions.filter((s) => trimestre(s.debut) === t && demande(m, s.demandeId)?.statut !== "annulee");
}

export function sessionsTenues(m: Monde, filtre?: { etablissementId?: string; tisseurId?: string }) {
  return m.sessions.filter(
    (s) =>
      sessionTenue(s) &&
      (!filtre?.etablissementId || s.etablissementId === filtre.etablissementId) &&
      (!filtre?.tisseurId || s.tisseurId === filtre.tisseurId),
  );
}

export function sessionsAVenir(m: Monde, filtre?: { etablissementId?: string; tisseurId?: string }) {
  return m.sessions
    .filter(
      (s) =>
        !estPasse(s.debut) &&
        demande(m, s.demandeId)?.statut !== "annulee" &&
        (!filtre?.etablissementId || s.etablissementId === filtre.etablissementId) &&
        (!filtre?.tisseurId || s.tisseurId === filtre.tisseurId),
    )
    .sort((a, b) => versMs(a.debut) - versMs(b.debut));
}

export const jeunesEmarges = (sessions: Session[]) => sessions.reduce((a, s) => a + s.presents, 0);
export const avisRecus = (sessions: Session[]) => sessions.reduce((a, s) => a + nbAvis(s), 0);

export function statsTisseur(m: Monde, id: string) {
  const tenues = sessionsTenues(m, { tisseurId: id });
  return {
    sessions: tenues.length,
    jeunes: jeunesEmarges(tenues),
    avis: avisRecus(tenues),
    note: noteMoyenne(tenues),
    aVenir: sessionsAVenir(m, { tisseurId: id }).length,
    etablissements: new Set(tenues.map((s) => s.etablissementId)).size,
  };
}

export function statsEtablissement(m: Monde, id: string) {
  const tenues = sessionsTenues(m, { etablissementId: id });
  const dem = m.demandes.filter((d) => d.etablissementId === id && d.origine !== "tisseur");
  return {
    sessions: tenues.length,
    jeunes: jeunesEmarges(tenues),
    avis: avisRecus(tenues),
    note: noteMoyenne(tenues),
    demandes: dem.length,
    enCours: dem.filter((d) => !["tenue", "evaluee", "annulee"].includes(d.statut)).length,
    aVenir: sessionsAVenir(m, { etablissementId: id }).length,
    presence: tenues.length ? jeunesEmarges(tenues) / tenues.reduce((a, s) => a + s.inscrits, 0) : 0,
    tisseurs: new Set(tenues.map((s) => s.tisseurId)).size,
  };
}

/** Part des avis à 4 ou 5 étoiles. */
export function partSatisfaits(sessions: Session[]) {
  const n = avisRecus(sessions);
  return n ? sessions.reduce((a, s) => a + s.notes[3] + s.notes[4], 0) / n : 0;
}

/** Jeunes émargés par semaine (lundi), sur les N dernières semaines tenues. */
export function jeunesParSemaine(m: Monde, n = 6) {
  const parSem = new Map<string, number>();
  const tenues = sessionsTenues(m).sort((a, b) => versMs(a.debut) - versMs(b.debut));
  for (const s of tenues) parSem.set(semaine(s.debut), (parSem.get(semaine(s.debut)) ?? 0) + s.presents);
  return [...parSem.entries()].slice(-n).map(([semaine, valeur]) => ({ semaine, valeur }));
}

/** Demandes reçues par jour ouvré, depuis le début du trimestre. */
export function demandesParJour(m: Monde) {
  const jours = ["Lu", "Ma", "Me", "Je", "Ve"];
  const compte = [0, 0, 0, 0, 0];
  for (const d of m.demandes) {
    if (trimestre(d.recueLe) !== TRIMESTRE_COURANT && trimestre(d.date) !== TRIMESTRE_COURANT) continue;
    const j = new Date(versMs(d.recueLe)).getUTCDay();
    if (j >= 1 && j <= 5) compte[j - 1]++;
  }
  return jours.map((jour, i) => ({ jour, valeur: compte[i] }));
}

/* -------------------------------- Demandes -------------------------------- */

export type FiltreDemandes = {
  statut?: StatutDemande | "a-traiter" | "en-attente" | "toutes";
  origine?: Demande["origine"] | "tous";
  q?: string;
  etablissementId?: string;
  tisseurId?: string;
};

const normaliser = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function texteRecherche(m: Monde, d: Demande) {
  const e = etablissement(m, d.etablissementId);
  const t = tisseur(m, d.tisseurId ?? d.tisseurSouhaiteId);
  return normaliser([d.id, d.theme, e.sigle, e.nom, e.ville, t ? nomComplet(t) : "", statut(d.statut).libelle].join(" "));
}

export function demandesFiltrees(m: Monde, f: FiltreDemandes = {}) {
  const q = f.q ? normaliser(f.q.trim()) : "";
  return m.demandes
    .filter((d) => {
      if (f.statut === "a-traiter" && !A_TRAITER.includes(d.statut)) return false;
      if (f.statut === "en-attente" && !EN_ATTENTE.includes(d.statut)) return false;
      if (f.statut && !["a-traiter", "en-attente", "toutes"].includes(f.statut) && d.statut !== f.statut) return false;
      if (f.origine && f.origine !== "tous" && d.origine !== f.origine) return false;
      if (f.etablissementId && d.etablissementId !== f.etablissementId) return false;
      if (f.tisseurId && d.tisseurId !== f.tisseurId) return false;
      if (q && !q.split(/\s+/).every((mot) => texteRecherche(m, d).includes(mot))) return false;
      return true;
    })
    .sort((a, b) => prioriteDemande(a) - prioriteDemande(b) || versMs(a.date) - versMs(b.date));
}

function prioriteDemande(d: Demande) {
  const ordre: StatutDemande[] = ["envoyee", "en_recherche", "proposee", "a_confirmer", "planifiee", "tenue", "evaluee", "annulee"];
  return ordre.indexOf(d.statut);
}

export function compteursDemandes(m: Monde, f: Omit<FiltreDemandes, "statut"> = {}) {
  const base = demandesFiltrees(m, { ...f, statut: "toutes" });
  const par = Object.fromEntries(STATUTS.map((s) => [s.code, base.filter((d) => d.statut === s.code).length])) as Record<StatutDemande, number>;
  return {
    toutes: base.length,
    aTraiter: base.filter((d) => A_TRAITER.includes(d.statut)).length,
    enAttente: base.filter((d) => EN_ATTENTE.includes(d.statut)).length,
    par,
  };
}

/** Moment où l'étape en cours a commencé (dernier changement de statut). */
export function debutEtape(d: Demande) {
  const ev = [...d.historique].reverse().find((h) => h.statut === d.statut);
  return ev?.quand ?? d.recueLe;
}

/** Échéance de l'étape en cours, d'après le délai promis par le statut. */
export function echeanceDemande(d: Demande): string | null {
  const delai = statut(d.statut).delaiHeures;
  if (delai === null || d.statut === "tenue") return null;
  // La réponse promise à l'établissement court depuis la réception (72 h en tout).
  // Après un retrait ou un refus du tisseur, la Fondation se donne 24 h pour réaffecter.
  if (d.statut === "en_recherche") {
    const relance = d.historique.some((h) => h.statut === "proposee");
    const e = relance ? ajouterHeures(debutEtape(d), 24) : ajouterHeures(d.recueLe, 72);
    const veille = ajouterHeures(d.date, -24);
    return versMs(veille) < versMs(e) ? veille : e;
  }
  return ajouterHeures(debutEtape(d), delai);
}

export function echeanceEnRetardOuProche(d: Demande, heures = 24) {
  const e = echeanceDemande(d);
  return e ? versMs(e) - versMs(MAINTENANT) < heures * 3600_000 : false;
}

/* ------------------------- Proposer un tisseur ------------------------- */

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * r * Math.asin(Math.sqrt(x)));
}

export type Candidat = { tisseur: Tisseur; distance: number; correspond: boolean; principal: boolean; occupe: boolean };

/**
 * Tisseurs pour une demande : ceux dont le métier correspond au thème d'abord
 * (domaine principal, puis secondaire), puis par distance. Un juriste n'apparaît
 * jamais en tête d'une demande santé.
 */
export function candidatsPour(m: Monde, d: Demande): Candidat[] {
  const e = etablissement(m, d.etablissementId);
  return tisseursValides(m)
    .map((t) => {
      const occupe = m.sessions.some(
        (s) => s.tisseurId === t.id && s.debut.slice(0, 10) === d.date.slice(0, 10) && s.demandeId !== d.id,
      );
      return {
        tisseur: t,
        distance: distanceKm(e, t),
        correspond: t.domaines.includes(d.domaine),
        principal: t.domaines[0] === d.domaine,
        occupe,
      };
    })
    .sort(
      (a, b) =>
        Number(b.correspond) - Number(a.correspond) ||
        Number(b.principal) - Number(a.principal) ||
        Number(a.occupe) - Number(b.occupe) ||
        a.distance - b.distance,
    );
}

export const domainesTisseur = (t: Tisseur): Domaine[] => t.domaines;

/* -------------------------------- Alertes -------------------------------- */

export const alertesOuvertes = (m: Monde) => m.alertes.filter((a) => !a.resolueLe);
export const alertesResolues = (m: Monde) => m.alertes.filter((a) => a.resolueLe);

export const TYPES_ALERTE: Record<Alerte["type"], { libelle: string; slug: string }> = {
  annulation_tardive: { libelle: "Annulation tardive", slug: "annulations" },
  sans_tisseur: { libelle: "Sans tisseur", slug: "sans-tisseur" },
  relance: { libelle: "Réponse attendue", slug: "relances" },
  absence: { libelle: "Absence ou retard", slug: "absences" },
};

/** Titre d'une alerte, construit depuis la demande : identique partout. */
export function titreAlerte(m: Monde, a: Alerte) {
  const d = demande(m, a.demandeId) as Demande;
  const e = etablissement(m, d.etablissementId);
  return `${TYPES_ALERTE[a.type].libelle} : « ${d.theme} », ${e.sigle}, demande ${d.id}`;
}

/* ------------------------------ Notifications ------------------------------ */

/** Notifications d'un espace ; pour l'espace Établissement, celles de l'établissement représenté. */
export const notificationsDe = (m: Monde, espace: EspaceNotif, etablissementId?: string) =>
  m.notifications
    .filter((n) => n.espace === espace && (espace !== "etablissement" || !etablissementId || n.etablissementId === etablissementId))
    .sort((a, b) => versMs(b.quand) - versMs(a.quand));

export const nonLues = (m: Monde, espace: EspaceNotif, etablissementId?: string) =>
  notificationsDe(m, espace, etablissementId).filter((n) => !n.lue).length;

export const notificationAvecGras = (n: Notification) => n.texte.split(/\*\*(.+?)\*\*/g);

/* ------------------------------- Validations ------------------------------- */

export const etablissementsAValider = (m: Monde) => m.etablissements.filter((e) => e.statutCompte === "a_valider");
export const candidatures = (m: Monde) => m.tisseurs.filter((t) => t.statut === "candidature");

/** Un seul compteur pour l'entrée Réseau : tout ce qui attend une validation. */
export const aValider = (m: Monde) => etablissementsAValider(m).length + candidatures(m).length;

export function verificationsEtablissement(e: Etablissement) {
  return [
    { cle: "compteActive" as const, libelle: "Compte activé", ok: e.verifications.compteActive },
    { cle: "profilComplet" as const, libelle: "Profil de l'établissement complet", ok: e.verifications.profilComplet },
    { cle: "roleVerifie" as const, libelle: "Rôle du référent vérifié", ok: e.verifications.roleVerifie },
  ];
}

export function verificationsTisseur(t: Tisseur) {
  return [
    { cle: "metier" as const, libelle: "Métier et employeur vérifiés", ok: t.verifications.metier },
    { cle: "entretien" as const, libelle: "Entretien avec la Fondation", ok: t.verifications.entretien },
    { cle: "charte" as const, libelle: "Charte de l'intervenant signée", ok: t.verifications.charte },
  ];
}

/** Ce qui manque encore, en une phrase (info-bulle du bouton Valider). */
export function manque(verifs: { libelle: string; ok: boolean }[]) {
  const reste = verifs.filter((v) => !v.ok).map((v) => v.libelle.toLowerCase());
  return reste.length ? `Il manque : ${reste.join(", ")}.` : "";
}

/* --------------------------------- Étapes --------------------------------- */

/** Étapes fêtées d'un tisseur : première session, 100 jeunes, un an d'engagement. */
export function etapesTisseur(m: Monde, id: string) {
  const t = tisseur(m, id) as Tisseur;
  const s = statsTisseur(m, id);
  const etapes: { titre: string; texte: string }[] = [];
  if (s.sessions >= 1) etapes.push({ titre: "Première session", texte: "Vous avez ouvert votre première porte. Merci." });
  if (s.jeunes >= 100) etapes.push({ titre: `Cap des ${Math.floor(s.jeunes / 100) * 100} jeunes franchi`, texte: `${nombre(s.jeunes)} jeunes ont vu un métier de près grâce à vous. Merci.` });
  if (t.engageDepuis && versMs(MAINTENANT) - versMs(t.engageDepuis) >= 365 * 86_400_000 - 86_400_000)
    etapes.push({ titre: "Un an d'engagement", texte: "Un an que vous tissez des destins avec nous." });
  return etapes;
}

/* ------------------------------ Indicateurs ------------------------------ */

export function indicateurs(m: Monde) {
  const trimestreS = sessionsDuTrimestre(m);
  const tenues = trimestreS.filter(sessionTenue);
  const inscrits = tenues.reduce((a, s) => a + s.inscrits, 0);
  const demandesT = m.demandes.filter((d) => trimestre(d.date) === TRIMESTRE_COURANT && d.origine !== "tisseur");
  const traitees = demandesT.filter((d) => d.historique.some((h) => h.statut === "en_recherche"));
  const dansDelai = traitees.filter((d) => {
    const prise = d.historique.find((h) => h.statut === "en_recherche") as { quand: string };
    return versMs(prise.quand) - versMs(d.recueLe) <= 24 * 3600_000;
  });
  return {
    sessions: trimestreS.length,
    sessionsTenues: tenues.length,
    sessionsAVenir: trimestreS.length - tenues.length,
    jeunes: jeunesEmarges(tenues),
    avis: avisRecus(tenues),
    note: noteMoyenne(tenues),
    satisfaits: partSatisfaits(tenues),
    presence: inscrits ? jeunesEmarges(tenues) / inscrits : 0,
    tauxAvis: jeunesEmarges(tenues) ? avisRecus(tenues) / jeunesEmarges(tenues) : 0,
    etablissements: new Set(tenues.map((s) => s.etablissementId)).size,
    tisseursActifs: new Set(tenues.map((s) => s.tisseurId)).size,
    mineurs: jeunesEmarges(tenues.filter((s) => s.mineurs)),
    priseEnChargeDansDelai: traitees.length ? dansDelai.length / traitees.length : 0,
    demandes: demandesT.length,
    annulees: demandesT.filter((d) => d.statut === "annulee").length,
  };
}

/** Indicateurs de qualité et de fonctionnement (écran Impact). */
export function indicateursDetail(m: Monde) {
  const tenues = sessionsDuTrimestre(m).filter(sessionTenue);
  const avis = avisRecus(tenues);
  const moy = (f: (s: Session) => number) => (avis ? tenues.reduce((a, s) => a + f(s) * nbAvis(s), 0) / avis : 0);
  const propositions = m.demandes.flatMap((d) => d.historique.filter((h) => h.statut === "proposee"));
  const acceptations = m.demandes.flatMap((d) => d.historique.filter((h) => h.statut === "a_confirmer"));
  const prises = m.demandes
    .map((d) => {
      const p = d.historique.find((h) => h.statut === "en_recherche");
      return p ? (versMs(p.quand) - versMs(d.recueLe)) / 3600_000 : null;
    })
    .filter((x): x is number => x !== null);
  const parTisseur = new Map<string, number>();
  for (const s of tenues) if (s.tisseurId) parTisseur.set(s.tisseurId, (parTisseur.get(s.tisseurId) ?? 0) + 1);
  const parEtab = new Map<string, number>();
  for (const s of tenues) parEtab.set(s.etablissementId, (parEtab.get(s.etablissementId) ?? 0) + s.presents);
  const parDomaine = new Map<Domaine, number>();
  for (const s of tenues) {
    const d = demande(m, s.demandeId);
    if (d) parDomaine.set(d.domaine, (parDomaine.get(d.domaine) ?? 0) + 1);
  }
  return {
    avant: moy((s) => s.avant),
    apres: moy((s) => s.apres),
    etape: avis ? tenues.reduce((a, s) => a + s.etapeDefinie, 0) / avis : 0,
    recommandation: avis ? tenues.reduce((a, s) => a + s.recommandent, 0) / avis : 0,
    heures: tenues.reduce((a, s) => a + (versMs(s.fin) - versMs(s.debut)) / 3600_000, 0),
    acceptation: propositions.length ? acceptations.length / propositions.length : 0,
    fidelite: parTisseur.size ? [...parTisseur.values()].filter((n) => n >= 2).length / parTisseur.size : 0,
    delaiPriseEnCharge: prises.length ? prises.reduce((a, b) => a + b, 0) / prises.length : 0,
    regions: new Set(tenues.map((s) => etablissement(m, s.etablissementId).ville)).size,
    parEtab: [...parEtab.entries()].map(([id, n]) => ({ etab: etablissement(m, id), n })).sort((a, b) => b.n - a.n),
    parDomaine: [...parDomaine.entries()].map(([d, n]) => ({ domaine: d, n })).sort((a, b) => b.n - a.n),
  };
}

export const pct = (x: number) => `${Math.round(x * 100)} %`;
export const note1 = (x: number) => x.toFixed(1).replace(".", ",");

/* ------------------------------------------------------------------ */
/* Fils de messages : un fil par demande, la Fondation au milieu        */
/* ------------------------------------------------------------------ */

/** Qui regarde le fil : la Fondation voit tout ; l'établissement et le tisseur ne voient que leurs échanges. */
export type VueFil = { cote: "fondation" } | { cote: "etablissement"; id: string } | { cote: "tisseur"; id: string };

export function filDe(m: Monde, demandeId: string, vue: VueFil): Message[] {
  const fil = m.messages.filter((x) => x.demandeId === demandeId).sort((a, b) => versMs(a.quand) - versMs(b.quand));
  if (vue.cote === "fondation") return fil;
  return fil.filter(
    (x) => (x.auteur === vue.cote && x.auteurId === vue.id) || (x.destinataire === vue.cote && x.destinataireId === vue.id),
  );
}

/** Messages adressés à la Fondation et pas encore lus (sur une demande, ou partout). */
export const messagesNonLus = (m: Monde, demandeId?: string) =>
  m.messages.filter((x) => x.destinataire === "fondation" && !x.lu && (!demandeId || x.demandeId === demandeId));

/** Un numéro de téléphone ou une adresse e-mail : jamais relayés entre établissement et tisseur. */
export function contientCoordonnees(texte: string) {
  const email = /[\w.+-]+@[\w-]+\.[\w.]+/;
  const tel = /(\+?\d[\d .-]{7,}\d)/;
  return email.test(texte) || tel.test(texte);
}

/** Le tisseur n'est montré à l'établissement qu'une fois qu'il a dit oui. */
export const tisseurVisiblePourEtab = (d: Demande) => ["a_confirmer", "planifiee", "tenue", "evaluee"].includes(d.statut);

/* ------------------------------------------------------------------ */
/* Modèles de messages automatiques                                     */
/* ------------------------------------------------------------------ */

export const EVENEMENTS: { code: EvenementModele; libelle: string; quand: string }[] = [
  { code: "demande_recue", libelle: "Demande reçue", quand: "Dès qu'un établissement envoie une demande" },
  { code: "prise_en_charge", libelle: "Prise en charge", quand: "Quand la coordination prend la demande en main" },
  { code: "proposition_tisseur", libelle: "Proposition au tisseur", quand: "Quand la Fondation sollicite un tisseur" },
  { code: "acceptation", libelle: "Acceptation du tisseur", quand: "Quand le tisseur dit oui" },
  { code: "confirmation_creneau", libelle: "Confirmation du créneau", quand: "Quand l'établissement confirme" },
  { code: "rappel_j2", libelle: "Rappel deux jours avant", quand: "Deux jours avant la session, à 9 h" },
  { code: "annulation", libelle: "Annulation avec motif", quand: "Quand une session est annulée" },
  { code: "remerciement", libelle: "Remerciement après la session", quand: "Le lendemain de la session" },
  { code: "invitation_etablissement", libelle: "Invitation d'établissement", quand: "Quand la Fondation invite un établissement" },
  { code: "invitation_partenaire", libelle: "Invitation de partenaire", quand: "Quand la Fondation invite un partenaire" },
];

export const CANAUX: Record<Canal, string> = { email: "E-mail", sms: "SMS", whatsapp: "WhatsApp" };

export const DESTINATAIRES: Record<DestinataireModele, string> = {
  etablissement: "Référent de l'établissement",
  eleves_par_ecole: "Élèves, par le référent de l'école",
  tisseur: "Tisseur",
  fondation: "Équipe de la Fondation",
  partenaire: "Partenaire",
};

export const VARIABLES: { cle: string; libelle: string }[] = [
  { cle: "prenom", libelle: "Prénom du destinataire" },
  { cle: "etablissement", libelle: "Nom de l'établissement" },
  { cle: "theme", libelle: "Thème de la session" },
  { cle: "date", libelle: "Date de la session" },
  { cle: "heure", libelle: "Heure de début" },
  { cle: "lieu", libelle: "Lieu" },
  { cle: "tisseur", libelle: "Nom du tisseur" },
  { cle: "motif", libelle: "Motif de l'annulation" },
  { cle: "contact", libelle: "Contact à la Fondation" },
  { cle: "lien", libelle: "Lien vers la plateforme" },
];

/** Un destinataire mineur ou un parent ne reçoit jamais de SMS ni de WhatsApp. */
export const canalAutorise = (destinataire: DestinataireModele, canal: Canal) => canal === "email" || destinataire !== "eleves_par_ecole";

/** Variables remplies avec une vraie session du monde, pour l'aperçu. */
export function variablesApercu(m: Monde, modele: Pick<ModeleMessage, "destinataire" | "evenement">): Record<string, string> {
  const ecole = modele.destinataire === "eleves_par_ecole";
  const d =
    m.demandes.find((x) => x.statut === "planifiee" && x.tisseurId === "baila" && (ecole ? x.etablissementId === "manguiers" : x.etablissementId === "ugb")) ??
    m.demandes[0];
  const e = etablissement(m, d.etablissementId);
  const ref = referentDe(m, e.id);
  const t = tisseur(m, d.tisseurId) ?? m.tisseurs[0];
  const awa = contactFondation(m);
  const prenom: Record<DestinataireModele, string> = {
    etablissement: ref.civilite ? `${ref.civilite} ${ref.nom}` : ref.prenom,
    eleves_par_ecole: ref.civilite ? `${ref.civilite} ${ref.nom}` : ref.prenom,
    tisseur: t.prenom,
    fondation: awa.prenom,
    partenaire: "Madame Sène",
  };
  const liens: Record<DestinataireModele, string> = {
    etablissement: modele.evenement === "invitation_etablissement" ? "fondation-m.sn/activer" : `fondation-m.sn/etablissement/demandes/${d.id}`,
    eleves_par_ecole: "fondation-m.sn/etablissement/sessions",
    tisseur: modele.evenement === "proposition_tisseur" ? "fondation-m.sn/intervenant/propositions" : "fondation-m.sn/intervenant/sessions",
    fondation: `fondation-m.sn/fondation/demandes/${d.id}`,
    partenaire: "fondation-m.sn/invitation",
  };
  return {
    prenom: prenom[modele.destinataire],
    etablissement: e.nom,
    theme: d.theme,
    date: jourLong(d.date),
    heure: heure(d.date),
    lieu: d.lieu,
    tisseur: nomComplet(t),
    motif: "les examens ont été avancés d'une semaine.",
    contact: nomComplet(awa),
    lien: liens[modele.destinataire],
  };
}

/** Remplace {variable} par sa valeur ; une variable inconnue reste visible pour être corrigée. */
export const remplir = (texte: string, valeurs: Record<string, string>) => texte.replace(/\{(\w+)\}/g, (tout, cle: string) => valeurs[cle] ?? tout);

export const variablesInconnues = (texte: string) =>
  [...texte.matchAll(/\{(\w+)\}/g)].map((x) => x[1]).filter((c) => !VARIABLES.some((v) => v.cle === c));
/* ------------------------------ Règles fixes ------------------------------ */

/** En dessous de ce nombre d'avis, la synthèse d'une session reste masquée (anonymat). */
export const SEUIL_AVIS = 5;

/** Délai de réponse promis à un partenaire, en heures. */
export const DELAI_PARTENAIRE_H = 72;

/* ------------------------------ Utilisateurs ------------------------------ */

export type FamilleUtilisateur = "fondation" | "etablissement" | "tisseur" | "partenaire";
export type StatutUtilisateur = "actif" | "invite" | "a_valider" | "suspendu" | "refuse";

export type Utilisateur = {
  id: string;
  prenom: string;
  nom: string;
  structure: string;
  famille: FamilleUtilisateur;
  role: string;
  statut: StatutUtilisateur;
  /** Dernier événement connu du compte, et son libellé */
  depuis: { libelle: string; quand: string };
  lien: string;
  photo?: string;
  teinte: Teinte;
};

export const LIBELLES_STATUT_UTILISATEUR: Record<StatutUtilisateur, { libelle: string; couleur: string }> = {
  actif: { libelle: "Actif", couleur: "m-ok" },
  invite: { libelle: "Invité", couleur: "m-doux" },
  a_valider: { libelle: "En validation", couleur: "m-alerte" },
  suspendu: { libelle: "Suspendu", couleur: "m-neutre" },
  refuse: { libelle: "Refusé", couleur: "m-neutre" },
};

const ROLES_EQUIPE: Record<MembreFondation["role"], string> = {
  fondation_admin: "Direction et administration",
  fondation_coordination: "Coordination",
  fondation_intervenants: "Réseau des tisseurs",
  fondation_impact: "Impact et partenariats",
};

/** Tous les comptes de la plateforme : équipe, référents, tisseurs et partenaires. */
export function utilisateurs(m: Monde): Utilisateur[] {
  const equipe: Utilisateur[] = m.equipe.map((p) => ({
    id: `equipe-${p.id}`, prenom: p.prenom, nom: p.nom, structure: "Fondation M", famille: "fondation", role: ROLES_EQUIPE[p.role],
    statut: "actif", depuis: { libelle: "Dernière connexion", quand: p.derniereConnexion }, lien: "/fondation/equipe", teinte: p.teinte,
  }));
  const refs: Utilisateur[] = m.referents.map((r) => {
    const e = etablissement(m, r.etablissementId);
    const statutU: StatutUtilisateur =
      e.statutCompte === "valide" ? "actif" : e.statutCompte === "a_valider" ? "a_valider" : e.statutCompte === "invite" ? "invite" : "refuse";
    const depuis = e.valideLe
      ? { libelle: "Validé le", quand: e.valideLe }
      : e.activeLe
        ? { libelle: "Activé le", quand: e.activeLe }
        : { libelle: "Invité le", quand: e.inviteLe };
    return {
      id: `ref-${r.id}`, prenom: r.prenom, nom: r.nom, structure: e.nom, famille: "etablissement",
      role: e.type === "universite" ? "Référent d'établissement (supérieur)" : "Référent d'établissement (collège ou lycée)", statut: statutU, depuis,
      lien: `/fondation/etablissements/${e.id}`, teinte: e.teinte,
    };
  });
  const tiss: Utilisateur[] = m.tisseurs.map((t) => ({
    id: `tis-${t.id}`, prenom: t.prenom, nom: t.nom, structure: t.proposePar ? `${t.metier}, proposé par ${t.proposePar}` : t.metier,
    famille: "tisseur", role: "Tisseur de destins",
    statut: t.statut === "valide" ? "actif" : t.statut === "candidature" ? "a_valider" : t.statut === "suspendu" ? "suspendu" : "refuse",
    depuis: t.engageDepuis ? { libelle: "Engagé depuis le", quand: t.engageDepuis } : { libelle: "Candidature le", quand: t.candidatureLe },
    lien: `/fondation/intervenants/${t.id}`, photo: t.photo, teinte: t.teinte,
  }));
  const part: Utilisateur[] = m.bailleurs.map((b) => ({
    id: `bai-${b.id}`, prenom: b.contact.prenom, nom: b.contact.nom, structure: b.nom, famille: "partenaire", role: "Partenaire financier",
    statut: b.statut === "actif" ? "actif" : "invite",
    depuis: b.activeLe ? { libelle: "Activé le", quand: b.activeLe } : { libelle: "Invité le", quand: b.inviteLe },
    lien: "/fondation/bailleurs?onglet=partenaires", teinte: "j",
  }));
  return [...equipe, ...refs, ...tiss, ...part];
}

export function utilisateursFiltres(m: Monde, f: { famille?: FamilleUtilisateur | "tous"; q?: string }) {
  const q = f.q ? normaliser(f.q.trim()) : "";
  return utilisateurs(m).filter(
    (u) =>
      (!f.famille || f.famille === "tous" || u.famille === f.famille) &&
      (!q || q.split(/\s+/).every((mot) => normaliser(`${u.prenom} ${u.nom} ${u.structure} ${u.role}`).includes(mot))),
  );
}

/* ------------------------------ Partenaires ------------------------------ */


export const demandesDuBailleur = (m: Monde, bailleurId: string) =>
  m.demandesBailleurs.filter((d) => d.bailleurId === bailleurId).sort((a, b) => versMs(b.recueLe) - versMs(a.recueLe));

export const echeanceDemandeBailleur = (d: DemandeBailleur) => ajouterHeures(d.recueLe, DELAI_PARTENAIRE_H);

export const demandesBailleursOuvertes = (m: Monde) => m.demandesBailleurs.filter((d) => d.statut !== "repondue");

/** Sessions d'un programme : celles des domaines qu'il finance, sur son année, hors annulées. */
export function sessionsProgramme(m: Monde, p: Programme) {
  return m.sessions
    .filter((s) => {
      const d = demande(m, s.demandeId);
      return (
        !!d &&
        d.statut !== "annulee" &&
        (!p.domaines.length || p.domaines.includes(d.domaine)) &&
        (!p.etablissements?.length || p.etablissements.includes(s.etablissementId)) &&
        s.debut.startsWith(String(p.annee))
      );
    })
    .sort((a, b) => b.debut.localeCompare(a.debut));
}

/** Profil agrégé des jeunes présents : part de filles et tranches d'âge (jamais nominatif). */
export function profilJeunes(sessions: Session[]) {
  const ages = Object.fromEntries(TRANCHES_AGE.map((t) => [t, 0])) as Record<TrancheAge, number>;
  let femmes = 0;
  let total = 0;
  for (const s of sessions) {
    if (!s.profil) continue;
    femmes += s.profil.femmes;
    total += s.presents;
    for (const t of TRANCHES_AGE) ages[t] += s.profil.ages[t];
  }
  return { total, femmes, partFemmes: total ? femmes / total : 0, ages };
}

/** Fréquence des rencontres : sessions tenues par mois, sur les mois couverts. */
export function frequenceMensuelle(sessions: Session[]) {
  const mois = new Set(sessions.map((s) => s.debut.slice(0, 7)));
  return mois.size ? sessions.length / mois.size : 0;
}

export function statsProgramme(m: Monde, p: Programme) {
  const toutes = sessionsProgramme(m, p);
  const tenues = toutes.filter(sessionTenue);
  return { sessions: toutes.length, tenues: tenues.length, jeunes: jeunesEmarges(tenues), note: noteMoyenne(tenues), avis: avisRecus(tenues) };
}

/** Bilan d'un mécène ou partenaire : les sessions tenues de ses programmes, sans doublon. */
export function statsBailleur(m: Monde, bailleurId: string) {
  const b = bailleur(m, bailleurId);
  const vues = new Set<string>();
  const tenues = b.programmes
    .flatMap((p) => sessionsProgramme(m, p))
    .filter((s) => sessionTenue(s) && !vues.has(s.id) && vues.add(s.id));
  const inscrits = tenues.reduce((a, s) => a + s.inscrits, 0);
  const parTisseur = new Map<string, number>();
  for (const s of tenues) if (s.tisseurId) parTisseur.set(s.tisseurId, (parTisseur.get(s.tisseurId) ?? 0) + s.presents);
  const [phareId, phareJeunes] = [...parTisseur.entries()].sort((a, c) => c[1] - a[1])[0] ?? [];
  return {
    b,
    tenues,
    jeunes: jeunesEmarges(tenues),
    presence: inscrits ? jeunesEmarges(tenues) / inscrits : 0,
    note: noteMoyenne(tenues),
    etablissements: new Set(tenues.map((s) => s.etablissementId)).size,
    tisseurs: parTisseur.size,
    heures: tenues.reduce((a, s) => a + (versMs(s.fin) - versMs(s.debut)) / 3600_000, 0),
    phare: phareId ? { tisseur: tisseur(m, phareId), jeunes: phareJeunes } : undefined,
    phrase: m.phrases.find((ph) => tenues.some((s) => s.id === ph.sessionId && !s.mineurs)),
  };
}

/** Paroles anonymes reliées aux sessions d'un programme (jamais à un nom). */
export function parolesProgramme(m: Monde, p: Programme) {
  const ids = new Set(sessionsProgramme(m, p).map((s) => s.id));
  return m.phrases.filter((ph) => ids.has(ph.sessionId));
}
/* ------------------------- Inscriptions et invitations ------------------------- */

/** « https://www.UGB.edu.sn/ » ou « @ugb.edu.sn » devient « ugb.edu.sn ». */
export function normaliserDomaine(domaine: string) {
  return domaine
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/^@/, "")
    .replace(/\/.*$/, "");
}

/** Preuve du rôle (décision du 27 novembre) : l'adresse du référent est-elle au domaine de l'université ? */
export function emailAuDomaine(email: string, domaine: string) {
  const d = normaliserDomaine(domaine);
  const e = email.trim().toLowerCase().split("@")[1] ?? "";
  return !!d && !!e && (e === d || e.endsWith(`.${d}`));
}

/** Identifiant lisible et unique, tiré d'un sigle ou d'un nom. */
export function identifiantLibre(texte: string, pris: (id: string) => boolean, repli = "etablissement") {
  const base =
    texte.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || repli;
  let id = base;
  let k = 2;
  while (pris(id)) id = `${base}-${k++}`;
  return id;
}

export const bailleurs = (m: Monde) => m.bailleurs ?? [];
export const bailleur = (m: Monde, id: string | null | undefined) => bailleurs(m).find((b) => b.id === id) ?? bailleurs(m)[0];

/** Membre de l'équipe qui porte un rôle donné (le premier trouvé). */
export const membreParRole = (m: Monde, role: MembreFondation["role"]) => m.equipe.find((p) => p.role === role);

/** Qui a invité cet établissement, d'après le journal ; à défaut, le contact de la Fondation. */
export function invitePar(m: Monde, e: Etablissement) {
  const n = normaliser(e.sigle);
  const entree = m.journal.find((j) => j.quoi.startsWith("a invité") && normaliser(j.quoi).includes(n));
  const p = entree ? m.equipe.find((x) => nomComplet(x) === entree.qui) : undefined;
  return p ?? contactFondation(m);
}

/** Civilité et nom pour saluer : « Madame Lemare », sinon le nom d'affichage. */
export function salutation(r: Pick<Referent, "civilite" | "nom" | "affichage">) {
  return r.civilite ? `${r.civilite} ${r.nom}` : r.affichage;
}

/** Jours cités dans un texte de disponibilité (« Libre le mardi et le vendredi »). */
export const JOURS_SEMAINE = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"] as const;
export function joursDe(t: Pick<Tisseur, "jours" | "disponibilite">): string[] {
  if (t.jours) return t.jours;
  const txt = normaliser(t.disponibilite);
  return JOURS_SEMAINE.filter((j) => txt.includes(j));
}

/** Émargements nominatifs d'une session d'étudiants majeurs, du plus récent au plus ancien. */
export const emargementsDe = (s: Session) => (s.mineurs ? [] : [...(s.emargements ?? [])].reverse());

/* ------------------------------ Site public ------------------------------ */

/** Chiffres du pilote affichés sur le site public, depuis le début du programme (pas seulement le trimestre). */
export function chiffresPilote(m: Monde) {
  const tenues = m.sessions.filter(sessionTenue);
  const etabs = new Set(m.sessions.map((s) => s.etablissementId));
  const universites = m.etablissements.filter((e) => e.type === "universite" && etabs.has(e.id)).length;
  const satisfaits = partSatisfaits(tenues);
  return {
    jeunes: jeunesEmarges(tenues),
    sessions: m.sessions.length,
    sessionsTenues: tenues.length,
    etablissements: etabs.size,
    universites,
    tisseurs: tisseursValides(m).length,
    satisfaits,
    /** « 9 » pour 95 % : on arrondit toujours à l'inférieur, pour ne jamais embellir. */
    surDix: Math.floor(satisfaits * 10),
  };
}

/** « Ils tissent avec nous » : le Groupe ISM, les établissements qui ont accueilli une session et les partenaires actifs. */
export function partenairesSite(m: Monde) {
  const etabs = new Set(m.sessions.map((s) => s.etablissementId));
  return [
    "Groupe ISM",
    ...m.etablissements.filter((e) => e.type === "universite" && etabs.has(e.id)).map((e) => e.nom),
    ...m.bailleurs.filter((b) => b.statut === "actif").map((b) => b.nom),
  ];
}
