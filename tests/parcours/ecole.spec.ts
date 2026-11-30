import { expect, test } from "@playwright/test";

test.describe("École et onboarding", () => {
  test("parcours 1 complet : inviter, activer, puis valider", async ({ page }) => {
    await page.goto("/fondation/etablissements/inviter");
    await page.getByLabel("Nom", { exact: true }).fill("Lycée Blaise Diagne");
    await page.getByLabel("Ville").fill("Dakar");
    await page.getByLabel("Civilité et nom").fill("M. Diagne");
    await page.getByLabel("E-mail").fill("referent@blaise.demo.sn");
    await page.getByRole("button", { name: "Envoyer l'invitation" }).click();
    await page.getByRole("link", { name: "Ouvrir le lien d'activation" }).click();
    await expect(page).toHaveURL(/activer\/ecole\?e=/);
    await page.goto("/activer/ecole/validation");
    await expect(page.getByRole("status")).toContainText("activé");
    await page.goto("/fondation/reseau/validations");
    await expect(page.getByText("Lycée Blaise Diagne")).toBeVisible();
  });

  test("import CSV : les colonnes de contact sont refusées, l'autorisation parentale est lue", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-etablissement", "manguiers"));
    await page.goto("/etablissement/eleves/import");
    await page.getByLabel("Fichier CSV de vos élèves").setInputFiles({
      name: "eleves.csv",
      mimeType: "text/csv",
      buffer: Buffer.from("prenom;nom;classe;telephone;autorisation_parentale\nAwa;Diop;Seconde 4;770000000;oui\nIbou;Sall;Seconde 4;;non\n"),
    });
    await expect(page.getByText("n'est pas importée")).toBeVisible();
    await expect(page.getByText("2 élèves prêts, dont 1 sans autorisation parentale")).toBeVisible();
    await page.getByRole("button", { name: "Enregistrer 2 élèves" }).click();
    await expect(page.locator("table caption")).toHaveText("214 élèves");
  });

  test("demande puis annulation motivée", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-etablissement", "manguiers"));
    await page.goto("/etablissement/demandes/nouvelle");
    await page.getByLabel("Thème de la session").selectOption("Métiers de la santé");
    await page.getByRole("button", { name: "Continuer vers le tisseur" }).click();
    await page.getByText("J'accepte que la Fondation relaie").click();
    await page.getByRole("button", { name: "Envoyer la demande à la Fondation" }).click();
    await expect(page.locator(".m-sous .m-st")).toHaveText("Envoyée");
    await page.goto("/etablissement/sessions");
    await page.getByRole("button", { name: "Annuler" }).first().click();
    await page.getByLabel("Motif, expliqué simplement").fill("Le lycée est fermé pour les examens blancs.");
    await page.getByRole("button", { name: "Annuler et prévenir la Fondation" }).click();
    await expect(page.getByRole("status")).toContainText("Session annulée");
  });
});

test("parcours 5 : générer, relire et publier un rapport, visible côté bailleur", async ({ page }) => {
  await page.goto("/fondation/rapports");
  await page.getByRole("button", { name: "Générer le rapport" }).click();
  await expect(page.getByLabel("Le mot de la Fondation")).toHaveValue(/1 446 jeunes/);
  await page.getByText("J'ai relu les chiffres").click();
  await page.getByRole("button", { name: "Publier pour Fonds Teranga" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Publier le rapport" }).click();
  await page.goto("/bailleur/rapports");
  await expect(page.getByText("Trimestre 4, 2026")).toBeVisible();
});
