// Règles des inscriptions et du jour J, vérifiées sur le réducteur de la démo.
import { describe, expect, it } from "vitest";
import { reducteur } from "@/lib/demo/actions";
import { mondeInitial } from "@/lib/demo/monde";
import * as M from "@/lib/moteur";

const inscription = (email: string) =>
  reducteur(mondeInitial(), {
    type: "inscrireUniversite",
    nom: "Université du Sine Saloum", sigle: "USSEIN", ville: "Kaolack", adresse: "", service: "", effectif: "Moins de 500", domaine: "@ussein.edu.sn",
    referent: { prenom: "Aïda", nom: "Ndour", fonction: "Chargée de l'insertion", email, telephone: "" },
    justificatif: { fichier: "lettre.pdf", taille: "120 Ko", signataire: "Le recteur" },
  });

describe("Preuve du rôle du référent", () => {
  it("compare l'e-mail au domaine de l'université", () => {
    expect(M.emailAuDomaine("a.ndour@ussein.edu.sn", "ussein.edu.sn")).toBe(true);
    expect(M.emailAuDomaine("a.ndour@rh.ussein.edu.sn", "https://www.ussein.edu.sn/")).toBe(true);
    expect(M.emailAuDomaine("aida.ndour@gmail.com", "ussein.edu.sn")).toBe(false);
  });
  it("une adresse hors domaine crée l'établissement à valider avec un signalement", () => {
    const m = inscription("aida.ndour@gmail.com");
    const e = m.etablissements.find((x) => x.id === "ussein")!;
    expect(e.statutCompte).toBe("a_valider");
    expect(e.signalement?.type).toBe("verification_renforcee");
    expect(e.justificatif?.signataire).toBe("Le recteur");
    expect(M.etablissementsAValider(m).map((x) => x.id)).toContain("ussein");
  });
  it("une adresse au domaine ne pose pas de signalement, et la validation attend le rôle vérifié", () => {
    let m = inscription("a.ndour@ussein.edu.sn");
    expect(m.etablissements.find((x) => x.id === "ussein")!.signalement).toBeUndefined();
    m = reducteur(m, { type: "validerEtablissement", etablissementId: "ussein" });
    expect(m.etablissements.find((x) => x.id === "ussein")!.statutCompte).toBe("a_valider");
    m = reducteur(m, { type: "cocherVerifEtab", etablissementId: "ussein", cle: "roleVerifie", valeur: true });
    m = reducteur(m, { type: "validerEtablissement", etablissementId: "ussein" });
    expect(m.etablissements.find((x) => x.id === "ussein")!.statutCompte).toBe("valide");
  });
});

describe("Jour J et avis", () => {
  it("les émargements nominatifs ne concernent que les majeurs", () => {
    let m = reducteur(mondeInitial(), { type: "emarger", sessionId: "s0135", nom: "Awa Ndiaye", numero: "P31" });
    expect(M.session(m, "s0135")!.presents).toBe(1);
    expect(M.emargementsDe(M.session(m, "s0135")!)[0].nom).toBe("Awa Ndiaye");
    const mineurs = m.sessions.find((s) => s.mineurs && s.phase !== "avis")!;
    m = reducteur(m, { type: "emarger", sessionId: mineurs.id, nom: "Élève" });
    expect(M.session(m, mineurs.id)!.emargements).toBeUndefined();
  });
  it("la phrase « ce que j'ai appris » est gardée sans nom", () => {
    const avant = mondeInitial();
    const m = reducteur(avant, { type: "completerAvis", sessionId: "s0134", avant: 2, apres: 4, etape: true, phrase: "J'ai compris mes droits." });
    const p = m.phrases.at(-1)!;
    expect(p).toEqual({ sessionId: "s0134", texte: "J'ai compris mes droits." });
  });
  it("le tisseur propose une intervention qui arrive dans la file de la Fondation", () => {
    const m = reducteur(mondeInitial(), { type: "proposerIntervention", tisseurId: "baila", theme: "Lire son contrat", format: "Atelier", periode: "2027-02", places: 25, objectif: "" });
    const d = m.demandes.at(-1)!;
    expect(d.origine).toBe("tisseur");
    expect(d.statut).toBe("envoyee");
    expect(M.demandesFiltrees(m, { statut: "a-traiter" }).map((x) => x.id)).toContain(d.id);
  });
});
