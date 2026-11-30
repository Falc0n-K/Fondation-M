import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test.describe("Messages et exports", () => {
  test("un message de l'université, relayé par la Fondation, arrive chez le tisseur", async ({ page }) => {
    const texte = "Nos étudiants aimeraient des cas concrets de premiers contrats.";

    // L'université écrit à la Fondation depuis sa demande.
    await page.addInitScript(() => localStorage.setItem("fm-etablissement", "ugb"));
    await page.goto("/etablissement/demandes/0135");
    await page.getByRole("button", { name: "Écrire à Awa" }).click();
    const dialogue = page.getByRole("dialog");
    await expect(dialogue).toContainText("À propos de la demande 0135");
    await dialogue.getByLabel("Votre message").fill(texte);
    await dialogue.getByRole("button", { name: "Envoyer à Awa" }).click();
    await expect(page.getByRole("status")).toContainText("entre de bonnes mains");
    await expect(page.locator("#messages")).toContainText(texte);

    // La Fondation voit le message non lu, dans la file puis sur la demande.
    await page.goto("/fondation/demandes?statut=toutes&q=0135");
    await expect(page.locator("tr", { hasText: "Demande 0135" })).toContainText("1 message non lu");
    await page.goto("/fondation/demandes/0135");
    const fil = page.locator("#messages");
    await expect(fil).toContainText("1 non lu");
    const message = fil.locator("li", { hasText: texte });
    await expect(message).toContainText("Non lu");

    // Elle le relaie au tisseur.
    await message.getByRole("button", { name: "Relayer au tisseur" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Relayer au tisseur" }).click();
    await expect(page.getByRole("status")).toContainText("Message relayé à Baïla Diallo");
    await expect(fil).not.toContainText("1 non lu");

    // Le tisseur le voit, marqué comme relayé par la Fondation.
    await page.goto("/intervenant/sessions");
    const recu = page.locator("#messages li", { hasText: texte });
    await expect(recu).toBeVisible();
    await expect(recu).toContainText(/relayé par la Fondation/i);
  });

  test("l'export CSV de la file respecte les filtres", async ({ page }) => {
    await page.goto("/fondation/demandes?statut=toutes&type=ecoles");
    const attente = page.waitForEvent("download");
    await page.getByRole("button", { name: "Exporter en CSV" }).click();
    const telechargement = await attente;
    expect(telechargement.suggestedFilename()).toBe("demandes-toutes-ecoles-2026-11-26.csv");
    const contenu = readFileSync((await telechargement.path())!, "utf8");
    expect(contenu.charCodeAt(0)).toBe(0xfeff);
    const lignes = contenu.slice(1).split("\r\n");
    expect(lignes[0]).toBe("Numéro;Établissement;Demandeur;Thème;Type;Public;Places;Date souhaitée;Statut;Tisseur;Échéance");
    expect(lignes.slice(1).every((l) => l.includes("Collège ou lycée vers Fondation"))).toBe(true);
  });
});
