import { expect, test } from "@playwright/test";

test.describe("Fondation", () => {
  test("les chiffres de la demande 0142 sont les mêmes partout", async ({ page }) => {
    await page.goto("/fondation/demandes/0142");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Métiers de la santé");
    await expect(page.getByText("Vendredi 4 décembre, 15 h à 16 h 30")).toBeVisible();
    await expect(page.getByText("40", { exact: true })).toBeVisible();
    await page.goto("/fondation/alertes");
    await expect(page.getByText("Sans tisseur : « Métiers de la santé », UGB, demande 0142")).toBeVisible();
    await page.goto("/fondation/notifications");
    await expect(page.getByText("métiers de la santé, 40 étudiants, 4 décembre")).toBeVisible();
  });

  test("le compteur du menu correspond à la file « à traiter »", async ({ page }) => {
    await page.goto("/fondation/demandes");
    const pastille = await page.locator(".m-side a", { hasText: "Demandes" }).locator("i").innerText();
    await expect(page.locator("table caption")).toContainText(`${pastille} demande`);
    await expect(page.locator("tbody tr")).toHaveCount(Number(pastille));
  });

  test("parcours 1 : valider un établissement, bloqué tant qu'une vérification manque", async ({ page }) => {
    await page.goto("/fondation/reseau/validations");
    await page.getByRole("link", { name: "Vérifier et valider" }).first().click();
    await expect(page).toHaveURL(/etablissements\/filaos/);
    const valider = page.getByRole("button", { name: "Valider l'établissement" });
    await expect(valider).toBeDisabled();
    await page.getByLabel("Rôle du référent vérifié").check();
    await expect(valider).toBeEnabled();
    await valider.click();
    await expect(page.getByRole("status")).toContainText("Collège Les Filaos est validé");
    await page.goto("/fondation/etablissements");
    await expect(page.locator("tr", { hasText: "Collège Les Filaos" })).toContainText("Validé");
  });

  test("parcours 2 : valider un tisseur, ou refuser avec un motif", async ({ page }) => {
    await page.goto("/fondation/intervenants/fatou-sow");
    const valider = page.getByRole("button", { name: /Valider Fatou/ });
    await expect(valider).toBeDisabled();
    await page.getByLabel("Charte de l'intervenant signée").check();
    await valider.click();
    await expect(page.getByRole("status")).toContainText("Bienvenue à Fatou Sow");

    await page.goto("/fondation/intervenants/mamadou-diallo");
    await page.getByRole("button", { name: "Refuser la candidature" }).click();
    const dialogue = page.getByRole("dialog");
    await expect(dialogue).toContainText("Refuser la candidature de Mamadou Diallo ?");
    await expect(dialogue.getByRole("button", { name: "Refuser et prévenir" })).toHaveAttribute("aria-disabled", "true");
    await dialogue.getByLabel("Motif, expliqué simplement").focus();
    await dialogue.getByLabel("Motif, expliqué simplement").blur();
    await expect(dialogue.getByText("Quelques mots suffisent")).toBeVisible();
    await dialogue.getByLabel("Motif, expliqué simplement").fill("L'entretien n'a pas encore pu avoir lieu.");
    await dialogue.getByRole("button", { name: "Refuser et prévenir" }).click();
    await expect(page.getByRole("status")).toContainText("refusée");
  });

  test("parcours 3 : proposer un tisseur santé pour la 0142, avec annulation possible", async ({ page }) => {
    await page.goto("/fondation/demandes/0142/proposer");
    const premier = page.locator(".k-card").first();
    await expect(premier).toContainText(/Pharmacien|Sage-femme/);
    await page.getByRole("button", { name: /^Proposer / }).click();
    await expect(page).toHaveURL(/demandes\/0142$/);
    await expect(page.getByRole("status")).toContainText("a reçu la proposition");
    await expect(page.locator(".m-sous .m-st")).toHaveText("Proposée au tisseur");
    await page.getByRole("button", { name: "Annuler" }).click();
    await expect(page.locator(".m-sous .m-st")).toHaveText("En recherche");
  });

  test("parcours 4 : l'impact reprend les sessions et les avis", async ({ page }) => {
    await page.goto("/fondation/impact");
    await expect(page.getByText("Sur 744 avis anonymes")).toBeVisible();
    await expect(page.locator(".im-g .m-card", { hasText: "Sessions" }).locator(".m-big")).toHaveText("42");
  });

  test("le menu suit le rôle choisi", async ({ page }) => {
    await page.goto("/fondation");
    await expect(page.locator(".m-side .m-nav a")).toHaveCount(7);
    await page.getByLabel("Rôle de démonstration").first().selectOption("fondation_impact");
    await expect(page.locator(".m-side .m-nav a")).toHaveText([/Accueil/, /Impact/, /Partenaires/]);
  });
});
