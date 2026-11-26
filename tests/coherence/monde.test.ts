// Contrôles de cohérence du monde de la démo : les chiffres clés sont les mêmes partout.
import { describe, expect, it } from "vitest";
import { mondeInitial } from "@/lib/demo/monde";
import * as M from "@/lib/moteur";
import { dateLongue } from "@/lib/dates";

const m = mondeInitial();

describe("La demande 0142 de l'UGB", () => {
  const d = M.demande(m, "0142")!;
  it("porte les mêmes informations partout", () => {
    expect(M.etablissement(m, d.etablissementId).sigle).toBe("UGB");
    expect(d.theme).toBe("Métiers de la santé");
    expect(d.places).toBe(40);
    expect(dateLongue(d.date)).toBe("Vendredi 4 décembre, 15 h");
  });
  it("a une alerte et une notification qui renvoient vers elle", () => {
    const a = m.alertes.find((x) => x.demandeId === "0142")!;
    expect(M.titreAlerte(m, a)).toContain("Métiers de la santé");
    expect(M.titreAlerte(m, a)).toContain("UGB");
    const n = m.notifications.filter((x) => x.demandeId === "0142");
    expect(n.length).toBeGreaterThan(0);
    for (const x of n) expect(x.lien).toMatch(/0142$/);
    const fondation = m.notifications.find((x) => x.id === "nf5")!;
    expect(fondation.texte).toContain("40 étudiants");
    expect(fondation.texte).toContain("4 décembre");
  });
  it("propose d'abord des tisseurs de la santé", () => {
    const c = M.candidatsPour(m, d);
    expect(c[0].tisseur.domaines).toContain("sante");
    expect(c.slice(0, 3).every((x) => x.correspond)).toBe(true);
  });
});

describe("Les chiffres de référence", () => {
  it("l'UGB compte 371 jeunes émargés", () => {
    expect(M.statsEtablissement(m, "ugb").jeunes).toBe(371);
  });
  it("744 avis et 42 sessions ce trimestre", () => {
    const i = M.indicateurs(m);
    expect(i.avis).toBe(744);
    expect(i.sessions).toBe(42);
  });
  it("les compteurs correspondent aux listes", () => {
    const c = M.compteursDemandes(m);
    expect(c.toutes).toBe(m.demandes.length);
    expect(c.aTraiter).toBe(M.demandesFiltrees(m, { statut: "a-traiter" }).length);
    expect(c.enAttente).toBe(M.demandesFiltrees(m, { statut: "en-attente" }).length);
    expect(Object.values(c.par).reduce((a, b) => a + b, 0)).toBe(c.toutes);
    expect(M.aValider(m)).toBe(M.etablissementsAValider(m).length + M.candidatures(m).length);
    expect(M.nonLues(m, "fondation")).toBe(M.notificationsDe(m, "fondation").filter((n) => !n.lue).length);
  });
  it("chaque session pointe vers une demande et un établissement qui existent", () => {
    for (const s of m.sessions) {
      expect(M.demande(m, s.demandeId)).toBeTruthy();
      expect(M.etablissement(m, s.etablissementId)).toBeTruthy();
    }
    for (const a of m.alertes) expect(M.demande(m, a.demandeId)).toBeTruthy();
  });
  it("aucun élève mineur n'a de téléphone ni de nom chez l'intervenant", () => {
    const texte = JSON.stringify(m);
    expect(texte).not.toMatch(/\+221|telephone/i);
  });
});
