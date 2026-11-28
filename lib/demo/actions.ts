// Les décisions de la démo, sous forme de réducteur pur : (monde, action) => monde.
// Chaque décision met à jour la demande, son historique, le journal, les alertes
// et les notifications des personnes concernées. Supabase remplacera ce fichier
// par des appels serveur, avec la même forme d'actions.
import { ajouterHeures, dateCourte, MAINTENANT } from "@/lib/dates";
import type { Canal, Cote, Demande, Domaine, EspaceNotif, Etablissement, Monde, Notification, Parametres, Preferences, RoleFondation, SujetDemandeBailleur, Tisseur } from "@/lib/demo/monde";
import { peutModifier } from "@/lib/roles";
import { mondeInitial } from "@/lib/demo/monde";
import { canalAutorise, contientCoordonnees, distanceKm, emailAuDomaine, etablissement, identifiantLibre, nbAvis, nomComplet, normaliserDomaine, referentDe, tisseur, tisseurVisiblePourEtab } from "@/lib/moteur";

export type Acteur = { nom: string; espace: EspaceNotif | "systeme" };

export type Action =
  | { type: "reinitialiser" }
  | { type: "restaurer"; monde: Monde }
  | { type: "prendreEnCharge"; demandeId: string }
  | { type: "proposerTisseur"; demandeId: string; tisseurId: string; message?: string }
  | { type: "repondreProposition"; demandeId: string; accepte: boolean; motif?: string; autreDate?: string }
  | { type: "confirmerCreneau"; demandeId: string }
  | { type: "declinerDemande"; demandeId: string; motif: string; suite: string }
  | { type: "annulerDemande"; demandeId: string; motif: string }
  | { type: "creerDemande"; demande: Omit<Demande, "id" | "statut" | "historique" | "recueLe"> }
  | { type: "cocherVerifEtab"; etablissementId: string; cle: "compteActive" | "profilComplet" | "roleVerifie"; valeur: boolean }
  | { type: "validerEtablissement"; etablissementId: string }
  | { type: "refuserEtablissement"; etablissementId: string; motif: string }
  | { type: "inviterEtablissement"; nom: string; sigle: string; nature: "universite" | "lycee" | "college"; ville: string; referent: string; email: string }
  | { type: "activerEtablissement"; etablissementId: string; profil?: Etablissement["profil"] }
  | {
      type: "inscrireUniversite";
      nom: string; sigle: string; ville: string; adresse: string; service: string; effectif: string; domaine: string;
      referent: { prenom: string; nom: string; fonction: string; email: string; telephone: string };
      justificatif: { fichier: string; taille: string; signataire: string };
    }
  | { type: "activerBailleur"; bailleurId: string; interets: string[] }
  | { type: "activerMembre"; membreId: string }
  | { type: "majProfilTisseur"; tisseurId: string; metierLong: string; presentation: string; disponibilite: string; jours: string[]; preferences: NonNullable<Tisseur["preferences"]> }
  | { type: "proposerIntervention"; tisseurId: string; etablissementId?: string; theme: string; format: string; periode: string; places: number; objectif: string }
  | { type: "participerSession"; sessionId: string; question?: string }
  | { type: "enregistrerPresence"; sessionId: string; garder: number[] }
  | { type: "completerAvis"; sessionId: string; avant: number; apres: number; etape: boolean; phrase?: string }
  | { type: "cocherVerifTisseur"; tisseurId: string; cle: "metier" | "entretien" | "charte"; valeur: boolean }
  | { type: "validerTisseur"; tisseurId: string }
  | { type: "refuserTisseur"; tisseurId: string; motif: string }
  | { type: "suspendreTisseur"; tisseurId: string; motif: string }
  | { type: "resoudreAlerte"; alerteId: string; resolution: string }
  | { type: "marquerLue"; notificationId: string }
  | { type: "toutMarquerLu"; espace: EspaceNotif }
  | {
      type: "envoyerMessage"; de: string; a: string; texte: string; demandeId?: string;
      /** Par défaut : l'établissement écrit à la Fondation */
      auteur?: Cote; auteurId?: string; destinataire?: Cote; destinataireId?: string;
    }
  | { type: "relayerMessage"; messageId: string; vers: "etablissement" | "tisseur"; texte?: string }
  | { type: "marquerMessagesLus"; demandeId: string; lecteur: Cote; lecteurId?: string }
  | { type: "majModele"; modeleId: string; objet?: string; texte: string; canal: Canal; actif: boolean; role: RoleFondation }
  | { type: "majPreferences"; espace: EspaceNotif; preferences: Preferences }
  | { type: "remercierTisseur"; sessionId: string; texte: string; de: string }
  | { type: "publierRapport"; rapport: import("@/lib/demo/monde").Rapport }
  | { type: "ajouterEleves"; eleves: Omit<import("@/lib/demo/monde").Eleve, "id" | "sessions">[] }
  | { type: "creerCandidature"; prenom: string; nom: string; civilite: "Madame" | "Monsieur"; metier: string; employeur: string; domaine: import("@/lib/demo/monde").Domaine; ville: string; presentation: string; charte: boolean; domaines?: Domaine[]; proposePar?: string; email?: string; telephone?: string }
  | { type: "creerSession"; session: CreationSession }
  | { type: "inviterBailleur"; nom: string; prenom: string; nomContact: string; fonction: string; email: string }
  | { type: "creerDemandeBailleur"; bailleurId: string; sujet: SujetDemandeBailleur; programme: string; message: string }
  | { type: "repondreDemandeBailleur"; demandeId: string; reponse: string }
  | { type: "enregistrerParametres"; parametres: Parametres; resume: string }
  | { type: "ajouterSupport"; sessionId: string; fichier: string }
  | { type: "emarger"; sessionId: string; nom?: string; numero?: string; filiere?: string; main?: boolean }
  | { type: "cloreEmargement"; sessionId: string }
  | { type: "donnerAvis"; sessionId: string; note: number; recommande: boolean; phrase?: string };

/** Session organisée par la Fondation elle-même : demande d'origine « fondation », déjà planifiée. */
export type CreationSession = {
  etablissementId: string;
  tisseurId: string;
  theme: string;
  domaine: Domaine;
  format: string;
  public: string;
  places: number;
  date: string;
  fin: string;
  lieu: string;
  precisions: string;
};

export const SUJETS_BAILLEUR: Record<SujetDemandeBailleur, string> = {
  fonds: "Usage des fonds",
  financer: "Financer un programme",
  visite: "Visite de terrain",
};

/** Numéro de la prochaine demande : le même calcul pour le réducteur et pour l'écran qui redirige. */
export function prochainIdDemande(m: Monde) {
  const max = Math.max(...m.demandes.map((d) => Number(d.id)).filter((n) => !Number.isNaN(n)));
  return String(max + 1).padStart(4, "0");
}

/** Identifiant lisible tiré d'un nom : « Fonds Teranga » devient « fonds-teranga ». */
export function slug(texte: string) {
  return texte.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export type ActionAvecActeur = Action & { acteur?: Acteur; quand?: string };

let compteur = 0;
const nouvelId = (prefixe: string) => `${prefixe}-${Date.now().toString(36)}-${(compteur++).toString(36)}`;

function journal(m: Monde, qui: string, quoi: string, quand: string) {
  m.journal.unshift({ quand, qui, quoi });
}

function notifier(m: Monde, n: Omit<Notification, "id" | "lue">) {
  m.notifications.unshift({ ...n, id: nouvelId("n"), lue: false });
}

const espaceEtab = (m: Monde, etabId: string): EspaceNotif =>
  etablissement(m, etabId).type === "universite" ? "universite" : "ecole";

function lienEtab(m: Monde, d: Demande) {
  return espaceEtab(m, d.etablissementId) === "universite" ? `/universite/demandes/${d.id}` : `/ecole/sessions`;
}

/** Nouveau message dans le fil pour l'établissement ou le tisseur (seul Baïla Diallo a un espace de démo). */
function notifierFil(m: Monde, d: Demande, vers: Cote, texte: string, quand: string) {
  if (vers === "etablissement") {
    const espace = espaceEtab(m, d.etablissementId);
    const lien = espace === "universite" ? `/universite/demandes/${d.id}#messages` : `/ecole/sessions/${d.id}#messages`;
    notifier(m, { espace, categorie: "demandes", quand, demandeId: d.id, lien, texte });
  } else if (vers === "tisseur" && d.tisseurId === "baila") {
    const lien = d.statut === "proposee" ? "/intervenant/propositions#messages" : "/intervenant/sessions#messages";
    notifier(m, { espace: "intervenant", categorie: "demandes", quand, demandeId: d.id, lien, texte });
  }
}

function changerStatut(m: Monde, d: Demande, statut: Demande["statut"], quoi: string, qui: string, quand: string, motif?: string) {
  d.statut = statut;
  d.historique.push({ quand, quoi, qui, statut, motif });
}

export function reducteur(etat: Monde, action: ActionAvecActeur): Monde {
  if (action.type === "reinitialiser") return mondeInitial();
  // Une sauvegarde plus ancienne peut manquer de champs récents : on complète avec le monde initial.
  if (action.type === "restaurer") return { ...mondeInitial(), ...action.monde };

  const m = structuredClone(etat);
  const quand = action.quand ?? MAINTENANT;
  const qui = action.acteur?.nom ?? "Awa Diop";

  switch (action.type) {
    case "prendreEnCharge": {
      const d = m.demandes.find((x) => x.id === action.demandeId);
      if (!d || d.statut !== "envoyee") return etat;
      d.suiviPar = "awa";
      changerStatut(m, d, "en_recherche", "Prise en charge", `${qui}, coordination`, quand);
      journal(m, qui, `a pris en charge la demande ${d.id}`, quand);
      notifier(m, {
        espace: espaceEtab(m, d.etablissementId), categorie: "demandes", quand, demandeId: d.id, lien: lienEtab(m, d),
        texte: `**${qui}** a pris en charge votre demande « ${d.theme} ». Elle cherche le bon tisseur.`,
      });
      return m;
    }
    case "proposerTisseur": {
      const d = m.demandes.find((x) => x.id === action.demandeId);
      const t = tisseur(m, action.tisseurId);
      if (!d || !t) return etat;
      d.tisseurId = t.id;
      if (d.statut === "envoyee") changerStatut(m, d, "en_recherche", "Prise en charge", `${qui}, coordination`, quand);
      changerStatut(m, d, "proposee", `Proposée à ${nomComplet(t)}`, `${qui}, coordination`, quand);
      const s = m.sessions.find((x) => x.demandeId === d.id);
      if (s) s.tisseurId = undefined;
      journal(m, qui, `a proposé ${nomComplet(t)} pour la demande ${d.id}`, quand);
      // L'alerte « sans tisseur » ou d'annulation tardive devient une réaffectation en cours.
      m.alertes
        .filter((a) => a.demandeId === d.id && !a.resolueLe && a.type !== "relance")
        .forEach((a) => {
          a.resolueLe = quand;
          a.resolution = `${qui} a proposé ${nomComplet(t)}.`;
        });
      if (t.id === "baila")
        notifier(m, {
          espace: "intervenant", categorie: "demandes", quand, demandeId: d.id, lien: "/intervenant/propositions",
          texte: `La Fondation vous propose une session à **${etablissement(m, d.etablissementId).sigle}** : ${d.theme.toLowerCase()}, ${dateCourte(d.date, false)}.`,
        });
      return m;
    }
    case "repondreProposition": {
      const d = m.demandes.find((x) => x.id === action.demandeId);
      if (!d || d.statut !== "proposee") return etat;
      const t = tisseur(m, d.tisseurId);
      const nom = t ? nomComplet(t) : qui;
      if (action.accepte) {
        changerStatut(m, d, "a_confirmer", `${nom} accepte`, nom, quand);
        notifier(m, {
          espace: espaceEtab(m, d.etablissementId), categorie: "sessions", quand, demandeId: d.id, lien: lienEtab(m, d),
          texte: `**${nom}** accepte de venir pour « ${d.theme} ». Il vous reste à confirmer le créneau.`,
        });
        notifier(m, {
          espace: "fondation", categorie: "sessions", quand, demandeId: d.id, lien: `/fondation/demandes/${d.id}`,
          texte: `**${nom}** accepte la demande ${d.id}. L'établissement doit confirmer le créneau.`,
        });
      } else {
        d.tisseurId = undefined;
        const quoi = action.autreDate ? `${nom} propose une autre date : ${action.autreDate}` : `${nom} décline`;
        changerStatut(m, d, "en_recherche", quoi, nom, quand, action.motif);
        notifier(m, {
          espace: "fondation", categorie: "demandes", quand, demandeId: d.id, lien: `/fondation/demandes/${d.id}`,
          texte: `**${nom}** ne peut pas venir pour la demande ${d.id}${action.motif ? ` : ${action.motif}` : ""}. Un autre tisseur est à proposer.`,
        });
      }
      m.alertes.filter((a) => a.demandeId === d.id && a.type === "relance" && !a.resolueLe).forEach((a) => {
        a.resolueLe = quand;
        a.resolution = action.accepte ? `${nom} a accepté.` : `${nom} a répondu.`;
      });
      journal(m, nom, action.accepte ? `a accepté la demande ${d.id}` : `a décliné la demande ${d.id}`, quand);
      return m;
    }
    case "confirmerCreneau": {
      const d = m.demandes.find((x) => x.id === action.demandeId);
      if (!d || d.statut !== "a_confirmer") return etat;
      const ref = referentDe(m, d.etablissementId);
      const e = etablissement(m, d.etablissementId);
      changerStatut(m, d, "planifiee", "Créneau confirmé, session planifiée", `${ref.affichage}, ${e.sigle}`, quand);
      const existante = m.sessions.find((s) => s.demandeId === d.id);
      if (existante) existante.tisseurId = d.tisseurId;
      else
        m.sessions.push({
          id: `s${d.id}`, demandeId: d.id, etablissementId: d.etablissementId, tisseurId: d.tisseurId, theme: d.theme,
          debut: d.date, fin: d.fin, lieu: d.lieu, public: d.public, inscrits: e.type === "universite" ? 0 : d.places,
          presents: 0, notes: [0, 0, 0, 0, 0], mineurs: e.type !== "universite", avant: 0, apres: 0, etapeDefinie: 0, recommandent: 0,
        });
      journal(m, ref.affichage, `a confirmé le créneau de la demande ${d.id}`, quand);
      notifier(m, {
        espace: "fondation", categorie: "sessions", quand, demandeId: d.id, lien: `/fondation/agenda`,
        texte: `**${e.sigle}** confirme le créneau. La session « ${d.theme} » est planifiée.`,
      });
      if (d.tisseurId === "baila")
        notifier(m, {
          espace: "intervenant", categorie: "sessions", quand, demandeId: d.id, lien: "/intervenant/sessions",
          texte: `**${e.sigle}** confirme votre venue le ${dateCourte(d.date)}. Merci pour votre engagement.`,
        });
      return m;
    }
    case "declinerDemande":
    case "annulerDemande": {
      const d = m.demandes.find((x) => x.id === action.demandeId);
      if (!d) return etat;
      const parFondation = action.type === "declinerDemande";
      d.motifAnnulation = action.motif;
      changerStatut(
        m, d, "annulee",
        parFondation ? "Demande déclinée par la Fondation" : "Demande annulée",
        parFondation ? `${qui}, coordination` : qui, quand,
        parFondation ? `${action.motif} Suite proposée : ${action.suite}` : action.motif,
      );
      m.alertes.filter((a) => a.demandeId === d.id && !a.resolueLe).forEach((a) => {
        a.resolueLe = quand;
        a.resolution = "Demande annulée.";
      });
      journal(m, qui, `${parFondation ? "a décliné" : "a annulé"} la demande ${d.id}`, quand);
      if (parFondation)
        notifier(m, {
          espace: espaceEtab(m, d.etablissementId), categorie: "demandes", quand, demandeId: d.id, lien: lienEtab(m, d),
          texte: `La Fondation ne peut pas donner suite à « ${d.theme} » : ${action.motif} **Notre proposition** : ${action.suite}`,
        });
      else
        notifier(m, {
          espace: "fondation", categorie: "demandes", quand, demandeId: d.id, lien: `/fondation/demandes/${d.id}`,
          texte: `**${etablissement(m, d.etablissementId).sigle}** annule « ${d.theme} ». Motif : ${action.motif}`,
        });
      return m;
    }
    case "creerDemande": {
      const id = prochainIdDemande(m);
      const e = etablissement(m, action.demande.etablissementId);
      const ref = referentDe(m, e.id);
      const nouvelle: Demande = {
        ...action.demande, id, statut: "envoyee", recueLe: quand,
        historique: [{ quand, quoi: "Demande envoyée à la Fondation", qui: `${ref.affichage}, ${e.sigle}`, statut: "envoyee" }],
      };
      m.demandes.push(nouvelle);
      journal(m, ref.affichage, `a envoyé la demande ${id}`, quand);
      notifier(m, {
        espace: "fondation", categorie: "demandes", quand, demandeId: id, lien: `/fondation/demandes/${id}`,
        texte: `**${e.sigle}** a envoyé une demande : ${nouvelle.theme.toLowerCase()}, ${nouvelle.places} places, ${dateCourte(nouvelle.date, false)}.`,
      });
      return m;
    }
    case "cocherVerifEtab": {
      const e = m.etablissements.find((x) => x.id === action.etablissementId);
      if (!e) return etat;
      e.verifications[action.cle] = action.valeur;
      return m;
    }
    case "validerEtablissement": {
      const e = m.etablissements.find((x) => x.id === action.etablissementId);
      if (!e || !Object.values(e.verifications).every(Boolean)) return etat;
      e.statutCompte = "valide";
      e.valideLe = quand;
      journal(m, qui, `a validé ${e.nom}`, quand);
      return m;
    }
    case "refuserEtablissement": {
      const e = m.etablissements.find((x) => x.id === action.etablissementId);
      if (!e) return etat;
      e.statutCompte = "refuse";
      journal(m, qui, `a refusé ${e.nom} : ${action.motif}`, quand);
      return m;
    }
    case "inviterEtablissement": {
      const id = action.sigle.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-");
      if (m.etablissements.some((e) => e.id === id)) return etat;
      const refId = `ref-${id}`;
      const [prenom, ...reste] = action.referent.trim().split(/\s+/);
      m.referents.push({ id: refId, prenom, nom: reste.join(" ") || prenom, affichage: action.referent.trim(), fonction: "Référent", etablissementId: id, email: action.email });
      m.etablissements.push({
        id, sigle: action.sigle, nom: action.nom, type: action.nature, ville: action.ville, lieuHabituel: "À préciser par l'établissement",
        lat: 14.7, lng: -17.4, teinte: "t", referentId: refId, statutCompte: "invite",
        verifications: { compteActive: false, profilComplet: false, roleVerifie: false }, inviteLe: quand,
      });
      journal(m, qui, `a invité ${action.nom}`, quand);
      return m;
    }
    case "activerEtablissement": {
      const e = m.etablissements.find((x) => x.id === action.etablissementId);
      if (!e || e.statutCompte !== "invite") return etat;
      e.statutCompte = "a_valider";
      e.activeLe = quand;
      e.verifications.compteActive = true;
      e.verifications.profilComplet = true;
      if (action.profil) e.profil = action.profil;
      notifier(m, {
        espace: "fondation", categorie: "comptes", quand, lien: "/fondation/reseau/validations",
        texte: `**${e.nom}** a activé son compte. Il attend votre validation.`,
      });
      return m;
    }
    case "cocherVerifTisseur": {
      const t = m.tisseurs.find((x) => x.id === action.tisseurId);
      if (!t) return etat;
      t.verifications[action.cle] = action.valeur;
      return m;
    }
    case "validerTisseur": {
      const t = m.tisseurs.find((x) => x.id === action.tisseurId);
      if (!t || !Object.values(t.verifications).every(Boolean)) return etat;
      t.statut = "valide";
      t.engageDepuis = quand.slice(0, 10);
      journal(m, qui, `a validé ${nomComplet(t)}, nouveau tisseur`, quand);
      return m;
    }
    case "refuserTisseur":
    case "suspendreTisseur": {
      const t = m.tisseurs.find((x) => x.id === action.tisseurId);
      if (!t) return etat;
      t.statut = action.type === "refuserTisseur" ? "refuse" : "suspendu";
      journal(m, qui, `${action.type === "refuserTisseur" ? "a refusé la candidature de" : "a suspendu"} ${nomComplet(t)} : ${action.motif}`, quand);
      return m;
    }
    case "resoudreAlerte": {
      const a = m.alertes.find((x) => x.id === action.alerteId);
      if (!a || a.resolueLe) return etat;
      a.resolueLe = quand;
      a.resolution = action.resolution;
      journal(m, qui, `a résolu l'alerte de la demande ${a.demandeId}`, quand);
      return m;
    }
    case "marquerLue": {
      const n = m.notifications.find((x) => x.id === action.notificationId);
      if (!n || n.lue) return etat;
      n.lue = true;
      return m;
    }
    case "toutMarquerLu": {
      m.notifications.filter((n) => n.espace === action.espace).forEach((n) => (n.lue = true));
      return m;
    }
    case "envoyerMessage": {
      const auteur = action.auteur ?? "etablissement";
      const destinataire = action.destinataire ?? "fondation";
      const d = action.demandeId ? m.demandes.find((x) => x.id === action.demandeId) : undefined;
      // Établissement et tisseur n'écrivent qu'à la Fondation ; la Fondation ne transmet jamais de coordonnées.
      if (auteur !== "fondation" && destinataire !== "fondation") return etat;
      if (auteur === "fondation" && destinataire !== "fondation" && (!d || contientCoordonnees(action.texte))) return etat;
      const destinataireId =
        action.destinataireId ?? (d && destinataire === "etablissement" ? d.etablissementId : d && destinataire === "tisseur" ? d.tisseurId : undefined);
      if (destinataire === "tisseur" && !destinataireId) return etat;
      m.messages.push({
        id: nouvelId("msg"), quand, de: action.de, a: action.a, texte: action.texte, demandeId: action.demandeId,
        auteur, auteurId: action.auteurId, destinataire, destinataireId, lu: false,
      });
      const extrait = `« ${action.texte.slice(0, 80)}${action.texte.length > 80 ? "…" : ""} »`;
      if (destinataire === "fondation") {
        // Écrire à la Fondation, c'est aussi avoir lu ce qu'elle vous avait écrit.
        m.messages
          .filter((x) => x.demandeId === action.demandeId && x.destinataire === auteur && x.destinataireId === action.auteurId)
          .forEach((x) => (x.lu = true));
        notifier(m, {
          espace: "fondation", categorie: "demandes", quand, demandeId: action.demandeId,
          lien: action.demandeId ? `/fondation/demandes/${action.demandeId}#messages` : "/fondation",
          texte: `**${action.de}** vous écrit : ${extrait}`,
        });
      } else if (d) {
        m.messages.filter((x) => x.demandeId === d.id && x.destinataire === "fondation" && x.auteur === destinataire).forEach((x) => (x.lu = true));
        notifierFil(m, d, destinataire, `**La Fondation** vous écrit à propos de « ${d.theme} » : ${extrait}`, quand);
      }
      return m;
    }
    case "relayerMessage": {
      const o = m.messages.find((x) => x.id === action.messageId);
      if (!o || o.destinataire !== "fondation" || !o.demandeId || o.auteur === action.vers || o.auteur === "fondation") return etat;
      const d = m.demandes.find((x) => x.id === o.demandeId);
      if (!d) return etat;
      const texte = (action.texte ?? o.texte).trim();
      if (!texte || contientCoordonnees(texte)) return etat;
      const e = etablissement(m, d.etablissementId);
      const t = tisseur(m, d.tisseurId);
      if (action.vers === "tisseur" && !t) return etat;
      // Le nom du tisseur n'est montré à l'établissement qu'une fois qu'il a dit oui.
      const deNom = o.auteur === "etablissement" ? e.nom : t && tisseurVisiblePourEtab(d) ? nomComplet(t) : "Le tisseur sollicité";
      m.messages.push({
        id: nouvelId("msg"), quand, de: `${qui}, Fondation M`, a: action.vers === "tisseur" && t ? nomComplet(t) : e.nom, texte, demandeId: d.id,
        auteur: "fondation", destinataire: action.vers, destinataireId: action.vers === "tisseur" && t ? t.id : e.id, lu: false,
        relaye: { origineId: o.id, deCote: o.auteur, deNom, par: qui },
      });
      o.lu = true;
      o.relayeVers = [...(o.relayeVers ?? []), action.vers];
      journal(m, qui, `a relayé un message de la demande ${d.id} ${action.vers === "tisseur" ? "au tisseur" : "à l'établissement"}`, quand);
      const source = action.vers === "tisseur" ? e.sigle : deNom === "Le tisseur sollicité" ? "le tisseur sollicité" : deNom;
      notifierFil(m, d, action.vers, `**La Fondation** vous relaie un message de ${source} : « ${texte.slice(0, 80)}${texte.length > 80 ? "…" : ""} »`, quand);
      return m;
    }
    case "marquerMessagesLus": {
      const cibles = m.messages.filter(
        (x) =>
          x.demandeId === action.demandeId && x.destinataire === action.lecteur && !x.lu &&
          (action.lecteur === "fondation" || x.destinataireId === action.lecteurId),
      );
      if (!cibles.length) return etat;
      cibles.forEach((x) => (x.lu = true));
      return m;
    }
    case "majModele": {
      const mo = m.modeles.find((x) => x.id === action.modeleId);
      if (!mo || !peutModifier(action.role, "reglages") || !action.texte.trim()) return etat;
      // Jamais de SMS ni de WhatsApp vers un mineur ou un parent : les rappels passent par l'école.
      if (!canalAutorise(mo.destinataire, action.canal)) return etat;
      mo.texte = action.texte.trim();
      mo.objet = action.canal === "email" ? action.objet?.trim() : undefined;
      mo.canal = action.canal;
      mo.actif = action.actif;
      mo.modifieLe = quand;
      mo.modifiePar = qui;
      journal(m, qui, `a modifié un modèle de message (${mo.id})`, quand);
      return m;
    }
    case "majPreferences": {
      m.preferences[action.espace] = { ...action.preferences };
      return m;
    }
    case "remercierTisseur": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s) return etat;
      s.remerciement = action.texte;
      journal(m, action.de, `a laissé un mot de remerciement pour la session ${s.demandeId}`, quand);
      if (s.tisseurId === "baila")
        notifier(m, {
          espace: "intervenant", categorie: "avis", quand, lien: "/intervenant/sessions",
          texte: `**${action.de}** vous remercie, par la Fondation : « ${action.texte.slice(0, 80)} »`,
        });
      return m;
    }
    case "publierRapport": {
      m.rapports.unshift(action.rapport);
      journal(m, qui, `a publié le rapport « ${action.rapport.titre} » pour ${action.rapport.pour}`, quand);
      return m;
    }
    case "ajouterEleves": {
      const base = m.eleves.length;
      action.eleves.forEach((e, i) => m.eleves.push({ ...e, id: `el-${base + i + 1}-${Date.now().toString(36)}`, sessions: 0 }));
      journal(m, qui, `a enregistré ${action.eleves.length} élèves`, quand);
      return m;
    }
    case "creerCandidature": {
      const base = `${action.prenom}-${action.nom}`.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      let id = base || "candidat";
      let k = 2;
      while (m.tisseurs.some((t) => t.id === id)) id = `${base}-${k++}`;
      m.tisseurs.push({
        id, civilite: action.civilite, prenom: action.prenom, nom: action.nom, metier: action.metier, metierLong: action.employeur ? `${action.metier}, ${action.employeur}` : action.metier,
        domaines: action.domaines?.length ? action.domaines : [action.domaine], ville: action.ville, lat: 14.7, lng: -17.45, teinte: "j",
        disponibilite: "À préciser avec la Fondation", formats: ["Conférence"], presentation: action.presentation || "Candidature reçue depuis le site.",
        parcours: action.employeur ? [{ titre: action.employeur, detail: action.metier }] : [],
        statut: "candidature", candidatureLe: quand, verifications: { metier: false, entretien: false, charte: action.charte },
        proposePar: action.proposePar, email: action.email, telephone: action.telephone,
      });
      if (action.proposePar) {
        const parEtab = m.etablissements.find((e) => e.id === action.proposePar);
        const proposant = parEtab ? parEtab.sigle : action.proposePar;
        journal(m, parEtab ? qui : action.proposePar, `a proposé ${action.prenom} ${action.nom} comme tisseur`, quand);
        notifier(m, {
          espace: "fondation", categorie: "comptes", quand, lien: `/fondation/intervenants/${id}`,
          texte: `**${proposant}** propose ${action.prenom} ${action.nom}, ${action.metier.toLowerCase()}, comme tisseur.`,
        });
        return m;
      }
      journal(m, `${action.prenom} ${action.nom}`, "a envoyé sa candidature de tisseur", quand);
      notifier(m, {
        espace: "fondation", categorie: "comptes", quand, lien: `/fondation/intervenants/${id}`,
        texte: `**${action.prenom} ${action.nom}**, ${action.metier.toLowerCase()}, a envoyé sa candidature de tisseur.`,
      });
      return m;
    }
    case "creerSession": {
      const c = action.session;
      const e = m.etablissements.find((x) => x.id === c.etablissementId);
      const t = tisseur(m, c.tisseurId);
      if (!e || !t || t.statut !== "valide") return etat;
      const id = prochainIdDemande(m);
      const ecole = e.type !== "universite";
      m.demandes.push({
        id, origine: "fondation", etablissementId: e.id, theme: c.theme, domaine: c.domaine, public: c.public, places: c.places,
        date: c.date, fin: c.fin, lieu: c.lieu, precisions: c.precisions, documents: [], choix: "fondation", tisseurId: t.id,
        statut: "planifiee", suiviPar: "awa", recueLe: quand, format: c.format,
        historique: [
          { quand, quoi: `Session organisée par la Fondation, avec ${nomComplet(t)}`, qui: `${qui}, coordination`, statut: "planifiee" },
        ],
      });
      m.sessions.push({
        id: `s${id}`, demandeId: id, etablissementId: e.id, tisseurId: t.id, theme: c.theme, debut: c.date, fin: c.fin, lieu: c.lieu,
        public: c.public, inscrits: ecole ? c.places : 0, presents: 0, notes: [0, 0, 0, 0, 0], mineurs: ecole,
        avant: 0, apres: 0, etapeDefinie: 0, recommandent: 0,
      });
      journal(m, qui, `a créé la session ${id} « ${c.theme} » avec ${e.sigle} et ${nomComplet(t)}`, quand);
      notifier(m, {
        espace: espaceEtab(m, e.id), categorie: "sessions", quand, demandeId: id, lien: ecole ? "/ecole/sessions" : "/universite/sessions",
        texte: `La Fondation organise une session chez vous : **${c.theme}**, ${dateCourte(c.date)}, avec ${nomComplet(t)}. Merci de l'accueillir.`,
      });
      if (t.id === "baila")
        notifier(m, {
          espace: "intervenant", categorie: "sessions", quand, demandeId: id, lien: "/intervenant/sessions",
          texte: `La Fondation vous a inscrit à une session à **${e.sigle}** : ${c.theme.toLowerCase()}, ${dateCourte(c.date)}. Merci pour votre engagement.`,
        });
      return m;
    }
    case "inviterBailleur": {
      const nom = action.nom.trim();
      if (!nom || m.bailleurs.some((b) => b.nom.toLowerCase() === nom.toLowerCase())) return etat;
      const base = slug(nom) || "partenaire";
      let id = base;
      let k = 2;
      while (m.bailleurs.some((b) => b.id === id)) id = `${base}-${k++}`;
      m.bailleurs.push({
        id, nom, statut: "invite", inviteLe: quand, invitePar: qui, programmes: [],
        contact: { prenom: action.prenom.trim(), nom: action.nomContact.trim(), fonction: action.fonction.trim(), email: action.email.trim() },
      });
      journal(m, qui, `a invité le partenaire ${nom} (${action.prenom.trim()} ${action.nomContact.trim()})`, quand);
      return m;
    }
    case "creerDemandeBailleur": {
      const b = m.bailleurs.find((x) => x.id === action.bailleurId);
      if (!b) return etat;
      const id = `db-${m.demandesBailleurs.length + 1}-${Date.now().toString(36)}`;
      m.demandesBailleurs.unshift({
        id, bailleurId: b.id, sujet: action.sujet, titre: SUJETS_BAILLEUR[action.sujet], programme: action.programme,
        message: action.message, recueLe: quand, statut: "nouvelle",
      });
      const contact = `${b.contact.prenom} ${b.contact.nom}`;
      journal(m, contact, `a écrit à la Fondation : ${SUJETS_BAILLEUR[action.sujet].toLowerCase()}, ${action.programme}`, quand);
      notifier(m, {
        espace: "fondation", categorie: "demandes", quand, lien: "/fondation/bailleurs",
        texte: `**${b.nom}** vous écrit : ${SUJETS_BAILLEUR[action.sujet].toLowerCase()}, ${action.programme}. Réponse attendue sous 72 h.`,
      });
      return m;
    }
    case "repondreDemandeBailleur": {
      const d = m.demandesBailleurs.find((x) => x.id === action.demandeId);
      if (!d || d.statut === "repondue") return etat;
      d.statut = "repondue";
      d.reponse = action.reponse;
      d.reponduLe = quand;
      const b = m.bailleurs.find((x) => x.id === d.bailleurId);
      journal(m, qui, `a répondu à ${b?.nom ?? "un partenaire"} : ${d.titre.toLowerCase()}`, quand);
      return m;
    }
    case "enregistrerParametres": {
      m.parametres = action.parametres;
      journal(m, qui, `a modifié les paramètres : ${action.resume}`, quand);
      return m;
    }
    case "inscrireUniversite": {
      const id = identifiantLibre(action.sigle || action.nom, (x) => m.etablissements.some((e) => e.id === x));
      const domaine = normaliserDomaine(action.domaine);
      const r = action.referent;
      const refId = identifiantLibre(`ref-${r.prenom}-${r.nom}`, (x) => m.referents.some((p) => p.id === x), "referent");
      m.referents.push({
        id: refId, prenom: r.prenom, nom: r.nom, affichage: `${r.prenom} ${r.nom}`, fonction: r.fonction || "Référent",
        etablissementId: id, email: r.email, telephone: r.telephone || undefined,
      });
      const horsDomaine = !emailAuDomaine(r.email, domaine);
      m.etablissements.push({
        id, sigle: action.sigle || action.nom, nom: action.nom, type: "universite", ville: action.ville,
        lieuHabituel: action.adresse || "À préciser par l'université", lat: 14.7, lng: -17.4, teinte: "t", referentId: refId,
        statutCompte: "a_valider", verifications: { compteActive: true, profilComplet: true, roleVerifie: false },
        inviteLe: quand, activeLe: quand, origine: "inscription", domaine, service: action.service, effectif: action.effectif,
        adresse: action.adresse, justificatif: { ...action.justificatif, deposeLe: quand },
        signalement: horsDomaine
          ? {
              type: "verification_renforcee", creeLe: quand,
              motif: `L'adresse ${r.email} n'est pas au domaine déclaré de l'université (${domaine || "non renseigné"}).`,
            }
          : undefined,
      });
      journal(m, `${r.prenom} ${r.nom}`, `a inscrit ${action.nom}`, quand);
      notifier(m, {
        espace: "fondation", categorie: "comptes", quand, lien: `/fondation/etablissements/${id}`,
        texte: `**${action.nom}** s'est inscrite, avec ${r.prenom} ${r.nom} pour référent.${horsDomaine ? " Adresse hors domaine : vérification renforcée." : ""}`,
      });
      return m;
    }
    case "activerBailleur": {
      const b = (m.bailleurs ?? []).find((x) => x.id === action.bailleurId);
      if (!b || b.activeLe) return etat;
      b.activeLe = quand;
      b.interets = action.interets;
      b.statut = "actif";
      journal(m, `${b.contact.prenom} ${b.contact.nom}`, `a ouvert l'espace partenaire de ${b.nom}`, quand);
      return m;
    }
    case "activerMembre": {
      const p = m.equipe.find((x) => x.id === action.membreId);
      if (!p) return etat;
      p.derniereConnexion = quand;
      journal(m, nomComplet(p), "a activé son compte de l'équipe", quand);
      return m;
    }
    case "majProfilTisseur": {
      const t = m.tisseurs.find((x) => x.id === action.tisseurId);
      if (!t) return etat;
      t.metierLong = action.metierLong || t.metierLong;
      t.presentation = action.presentation;
      t.disponibilite = action.disponibilite;
      t.jours = action.jours;
      t.preferences = action.preferences;
      journal(m, nomComplet(t), "a mis à jour son profil", quand);
      return m;
    }
    case "proposerIntervention": {
      const t = tisseur(m, action.tisseurId);
      if (!t) return etat;
      // « La Fondation choisit » : l'université validée la plus proche du tisseur, que la Fondation pourra changer.
      const univs = m.etablissements.filter((e) => e.type === "universite" && e.statutCompte === "valide");
      const e =
        univs.find((x) => x.id === action.etablissementId) ??
        [...univs].sort((a, b) => distanceKm(a, t) - distanceKm(b, t))[0];
      if (!e) return etat;
      const max = Math.max(...m.demandes.map((d) => Number(d.id)).filter((n) => !Number.isNaN(n)));
      const id = String(max + 1).padStart(4, "0");
      const debut = `${action.periode}-15T10:00`;
      m.demandes.push({
        id, origine: "tisseur", etablissementId: e.id, theme: action.theme, domaine: t.domaines[0],
        public: "Étudiants de toutes filières", places: action.places, date: debut, fin: heureSuivante(heureSuivante(debut)),
        lieu: e.lieuHabituel,
        precisions: `${action.format}. ${action.objectif}${action.etablissementId ? "" : " La Fondation choisit l'université."}`.trim(),
        documents: [], choix: "etablissement", tisseurSouhaiteId: t.id, statut: "envoyee", recueLe: quand,
        historique: [{ quand, quoi: "Proposition d'intervention envoyée à la Fondation", qui: nomComplet(t), statut: "envoyee" }],
      });
      journal(m, nomComplet(t), `a proposé une intervention : ${action.theme}`, quand);
      notifier(m, {
        espace: "fondation", categorie: "demandes", quand, demandeId: id, lien: `/fondation/demandes/${id}`,
        texte: `**${nomComplet(t)}** propose une intervention : « ${action.theme} », ${action.format.toLowerCase()}, ${action.places} étudiants.`,
      });
      return m;
    }
    case "participerSession": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s || s.mineurs) return etat;
      s.inscrits += 1;
      if (action.question?.trim()) s.questions = [...(s.questions ?? []), action.question.trim()];
      return m;
    }
    case "enregistrerPresence": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s || s.mineurs) return etat;
      const liste = s.emargements ?? [];
      s.emargements = liste.filter((_, i) => action.garder.includes(i));
      s.presents = s.emargements.length;
      journal(m, qui, `a enregistré la feuille de présence de la session ${s.demandeId} : ${s.presents} présents`, quand);
      return m;
    }
    case "completerAvis": {
      // Second écran de l'avis : moyennes « avant et après » mises à jour, phrase gardée sans aucun nom.
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s) return etat;
      const n = Math.max(1, nbAvis(s));
      s.avant = (s.avant * (n - 1) + action.avant) / n;
      s.apres = (s.apres * (n - 1) + action.apres) / n;
      if (action.etape) s.etapeDefinie += 1;
      if (action.phrase?.trim()) m.phrases.push({ sessionId: s.id, texte: action.phrase.trim() });
      return m;
    }
    case "ajouterSupport": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s) return etat;
      s.supports = [...(s.supports ?? []), action.fichier];
      journal(m, qui, `a déposé le support « ${action.fichier} » pour la session ${s.demandeId}`, quand);
      return m;
    }
    case "emarger": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s || s.mineurs || s.phase === "avis") return etat;
      s.presents += 1;
      if (action.nom?.trim())
        s.emargements = [
          ...(s.emargements ?? []),
          { nom: action.nom.trim(), numero: action.numero?.trim() || undefined, filiere: action.filiere?.trim() || s.public, quand, main: action.main },
        ];
      return m;
    }
    case "cloreEmargement": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s || s.mineurs) return etat;
      s.phase = "avis";
      journal(m, qui, `a clos l'émargement de la session ${s.demandeId} : ${s.presents} présents`, quand);
      return m;
    }
    case "donnerAvis": {
      const s = m.sessions.find((x) => x.id === action.sessionId);
      if (!s) return etat;
      s.notes[Math.min(5, Math.max(1, action.note)) - 1] += 1;
      if (action.recommande) s.recommandent += 1;
      if (action.phrase?.trim()) m.phrases.push({ sessionId: s.id, texte: action.phrase.trim() });
      return m;
    }
  }
  return etat;
}

export const heureSuivante = (iso: string) => ajouterHeures(iso, 1);
