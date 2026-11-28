// Règles du fil de messages, des modèles et des exports CSV.
import { describe, expect, it } from "vitest";
import { mondeInitial } from "@/lib/demo/monde";
import { reducteur } from "@/lib/demo/actions";
import * as M from "@/lib/moteur";
import { BOM, nomFichier, versCsv } from "@/lib/export";

describe("Le fil de messages d'une demande", () => {
  const m0 = mondeInitial();
  const m1 = reducteur(m0, {
    type: "envoyerMessage", de: "Moussa Sarr, UGB", a: "Awa Diop", texte: "Les étudiants aimeraient parler des stages.",
    demandeId: "0135", auteur: "etablissement", auteurId: "ugb",
  });
  const msg = m1.messages.at(-1)!;

  it("rattache le message à la demande, non lu pour la Fondation", () => {
    expect(msg.demandeId).toBe("0135");
    expect(msg.destinataire).toBe("fondation");
    expect(M.messagesNonLus(m1, "0135")).toHaveLength(1);
    expect(m1.notifications[0].lien).toBe("/fondation/demandes/0135#messages");
  });

  it("relaie au tisseur, marqué comme relayé, et le tisseur seul le voit", () => {
    const m2 = reducteur(m1, { type: "relayerMessage", messageId: msg.id, vers: "tisseur" });
    const relai = m2.messages.at(-1)!;
    expect(relai.relaye?.deNom).toBe("Université Gaston Berger");
    expect(relai.destinataireId).toBe("baila");
    expect(M.messagesNonLus(m2, "0135")).toHaveLength(0);
    expect(M.filDe(m2, "0135", { cote: "tisseur", id: "baila" }).map((x) => x.id)).toEqual([relai.id]);
    expect(M.filDe(m2, "0135", { cote: "etablissement", id: "ugb" }).map((x) => x.id)).toEqual([msg.id]);
    expect(m2.notifications[0].espace).toBe("intervenant");
  });

  it("refuse de relayer des coordonnées", () => {
    const m2 = reducteur(m1, { type: "relayerMessage", messageId: msg.id, vers: "tisseur", texte: "Appelez-moi au 77 123 45 67." });
    expect(m2).toBe(m1);
    expect(M.contientCoordonnees("écrivez à moussa.sarr@ugb.sn")).toBe(true);
    expect(M.contientCoordonnees("le 4 décembre à 15 h")).toBe(false);
  });

  it("interdit à l'établissement d'écrire directement au tisseur", () => {
    const m2 = reducteur(m0, { type: "envoyerMessage", de: "Moussa Sarr", a: "Baïla Diallo", texte: "Bonjour", demandeId: "0135", auteur: "etablissement", destinataire: "tisseur" });
    expect(m2).toBe(m0);
  });
});

describe("Les modèles de messages", () => {
  const m0 = mondeInitial();
  it("couvrent les dix événements du parcours", () => {
    for (const e of M.EVENEMENTS) expect(m0.modeles.some((x) => x.evenement === e.code)).toBe(true);
  });
  it("n'envoient jamais de SMS ni de WhatsApp vers les élèves mineurs", () => {
    for (const x of m0.modeles) expect(M.canalAutorise(x.destinataire, x.canal)).toBe(true);
    const m1 = reducteur(m0, { type: "majModele", modeleId: "rappel_j2-email-ecole", canal: "sms", texte: "Rappel", actif: true, role: "fondation_admin" });
    expect(m1).toBe(m0);
  });
  it("ne se modifient que par la direction et l'administration", () => {
    const refus = reducteur(m0, { type: "majModele", modeleId: "annulation-email", canal: "email", texte: "Nouveau texte", actif: true, role: "fondation_coordination" });
    expect(refus).toBe(m0);
    const ok = reducteur(m0, { type: "majModele", modeleId: "annulation-email", canal: "email", texte: "Nouveau texte", actif: true, role: "fondation_admin" });
    expect(ok.modeles.find((x) => x.id === "annulation-email")?.texte).toBe("Nouveau texte");
  });
  it("se remplissent avec une vraie session pour l'aperçu", () => {
    const mo = m0.modeles.find((x) => x.id === "confirmation_creneau-email")!;
    const texte = M.remplir(mo.texte, M.variablesApercu(m0, mo));
    expect(texte).not.toMatch(/\{\w+\}/);
    expect(texte).toContain("Baïla");
  });
});

describe("Les exports CSV", () => {
  it("utilisent le point-virgule et protègent les guillemets", () => {
    expect(versCsv(["A", "B"], [["x;y", 'il dit "oui"']])).toBe('A;B\r\n"x;y";"il dit ""oui"""');
    expect(BOM).toBe("﻿");
    expect(nomFichier("Demandes à traiter")).toBe("demandes-a-traiter-2026-11-26.csv");
  });
});
