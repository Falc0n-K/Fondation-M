import { expect, test } from "@playwright/test";

test.describe("Fondation, sessions et partenaires", () => {
  test("créer une session depuis l'agenda, puis la retrouver dans l'agenda", async ({ page }) => {
    await page.goto("/fondation/agenda");
    await page.getByRole("link", { name: "Créer une session" }).click();
    await expect(page).toHaveURL(/agenda\/nouvelle/);

    // Validation à la perte du focus
    const titre = page.getByLabel("Titre de la session", { exact: true });
    await titre.focus();
    await titre.blur();
    await expect(page.getByText("Donnez un titre à la session")).toBeVisible();

    await titre.fill("Les métiers du soin, racontés de près");
    await expect(page.getByText("Donnez un titre à la session")).toHaveCount(0);
    await page.getByLabel("Établissement", { exact: true }).selectOption({ label: "Université Gaston Berger" });
    await page.getByLabel("Promotion", { exact: true }).fill("Licence 1, sciences de la santé");
    await page.getByLabel("Places", { exact: true }).fill("60");
    // Thème santé : le premier tisseur proposé exerce un métier de la santé.
    const tisseur = page.getByLabel("Tisseur", { exact: true });
    await expect(tisseur.locator("option").nth(1)).toHaveText(/Sage-femme|Pharmacien|Pharmacienne/i);
    await tisseur.selectOption({ index: 1 });
    await page.getByLabel("Date", { exact: true }).fill("2026-12-16");
    await page.getByRole("button", { name: "Créer et prévenir les participants" }).click();

    await expect(page).toHaveURL(/fondation\/demandes\/\d{4}$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Les métiers du soin, racontés de près");
    await expect(page.locator(".m-sous .m-st")).toHaveText("Planifiée");
    await expect(page.getByRole("status")).toContainText("Session créée");

    await page.getByRole("link", { name: "Voir dans l'agenda" }).click();
    await expect(page).toHaveURL(/agenda\?date=2026-12-16/);
    await expect(page.locator(".ag-principal").getByText("Les métiers du soin", { exact: false }).first()).toBeVisible();
  });

  test("inviter un partenaire, visible dans la liste et l'administration", async ({ page }) => {
    await page.goto("/fondation/bailleurs");
    await page.getByRole("button", { name: "Inviter un partenaire" }).click();
    const dialogue = page.getByRole("dialog");
    await expect(dialogue).toContainText("Inviter un partenaire");
    await dialogue.getByLabel("Organisation").focus();
    await dialogue.getByLabel("Organisation").blur();
    await expect(dialogue.getByText("Le nom de l'organisation est nécessaire.")).toBeVisible();

    await dialogue.getByLabel("Organisation").fill("Fondation Baobab");
    await dialogue.getByLabel("Prénom").fill("Aïda");
    await dialogue.getByLabel("Nom", { exact: true }).fill("Ndour");
    await dialogue.getByLabel("E-mail").fill("aida.ndour@baobab.demo.sn");
    await dialogue.getByRole("button", { name: "Envoyer l'invitation" }).click();

    await expect(page.getByRole("status")).toContainText("Invitation envoyée à Aïda Ndour");
    await expect(page.getByRole("tab", { name: /Partenaires/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Fondation Baobab");
    await expect(page.getByRole("tabpanel")).toContainText("Invité le");

    await page.goto("/fondation/administration?role=partenaires");
    await expect(page.locator("tbody tr", { hasText: "Aïda Ndour" })).toContainText("Invité");
  });

  test("une demande du partenaire arrive côté Fondation", async ({ page }) => {
    await page.goto("/bailleur/demandes/nouvelle");
    await page.getByLabel("Visite de terrain").check();
    await page.getByLabel("Votre message").fill("Nous aimerions assister à une session au lycée Les Manguiers.");
    await page.getByRole("button", { name: "Envoyer à la Fondation" }).click();
    await expect(page).toHaveURL(/bailleur\/demandes$/);
    await expect(page.getByText("au lycée Les Manguiers", { exact: false })).toBeVisible();
    await page.goto("/fondation/bailleurs");
    await expect(page.getByRole("tabpanel")).toContainText("au lycée Les Manguiers");
  });

  test("proposer un collaborateur crée une candidature à valider", async ({ page }) => {
    await page.goto("/entreprise/proposer");
    await page.getByLabel("Prénom").fill("Ndèye");
    await page.getByLabel("Nom", { exact: true }).fill("Sène");
    await page.getByLabel("Métier").fill("Cheffe de projet numérique");
    await page.getByLabel("Ville").fill("Dakar");
    await page.getByLabel("E-mail").fill("ndeye.sene@teranga-digital.demo.sn");
    await page.getByText("Numérique", { exact: true }).click();
    await page.getByLabel("Cette personne a accepté d'être contactée par la Fondation M.").check();
    await page.getByRole("button", { name: "Envoyer à la Fondation" }).click();
    await expect(page.getByRole("status")).toContainText("Ndèye Sène est proposé");
    await page.goto("/fondation/reseau/validations");
    await expect(page.getByText("Ndèye Sène").first()).toBeVisible();
  });

  test("l'assistant calcule les émargés de l'UGB", async ({ page }) => {
    await page.goto("/fondation/assistant");
    await expect(page.getByText("371 étudiants")).toBeVisible();
  });

  test("pas de débordement horizontal à 375 px @mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const url of ["/fondation/agenda/nouvelle", "/fondation/administration", "/fondation/administration/parametres", "/fondation/bailleurs", "/fondation/assistant", "/bailleur/demandes/nouvelle", "/bailleur/programmes", "/entreprise/proposer"]) {
      await page.goto(url);
      const largeur = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(largeur, url).toBeLessThanOrEqual(375);
    }
  });
});
