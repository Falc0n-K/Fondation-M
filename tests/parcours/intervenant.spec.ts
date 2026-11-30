import { expect, test } from "@playwright/test";

test("candidature d'un tisseur, jusqu'aux validations de la Fondation", async ({ page }) => {
  await page.goto("/inscription/intervenant");
  await page.getByRole("link", { name: /Continuer/ }).first().click();
  await expect(page.locator("p[role=alert]")).toContainText("votre prénom");
  await page.getByLabel("Prénom").fill("Aïda");
  await page.getByLabel("Nom", { exact: true }).fill("Mbengue");
  await page.getByLabel("E-mail").fill("aida.mbengue@demo.sn");
  await page.getByRole("link", { name: /Continuer/ }).first().click();
  await expect(page).toHaveURL(/parcours/);
  await page.getByLabel("Métier actuel").fill("Infirmière");
  await page.getByLabel("Secteur d'activité").selectOption("Santé");
  await page.getByRole("link", { name: /Continuer/ }).first().click();
  await expect(page).toHaveURL(/engagement/);
  await page.getByRole("link", { name: /Envoyer|Continuer/ }).first().click();
  await expect(page.locator("p[role=alert]")).toContainText("charte");
  await page.getByLabel("J'accepte la charte du tisseur de destins.").check();
  await page.getByRole("link", { name: /Envoyer|Continuer/ }).first().click();
  await expect(page).toHaveURL(/validation/);
  await expect(page.getByRole("status")).toContainText("candidature est arrivée");
  await page.goto("/fondation/reseau/validations");
  await expect(page.getByText("Aïda Mbengue")).toBeVisible();
  await page.goto("/fondation/intervenants/aida-mbengue");
  await expect(page.getByRole("button", { name: /Valider Aïda/ })).toBeDisabled();
});

test("le catalogue de l'université filtre par domaine et mène à la demande", async ({ page }) => {
  await page.goto("/etablissement/tisseurs?domaine=sante");
  await expect(page.locator(".m-pc")).toHaveCount(3);
  await page.getByRole("link", { name: "Demander une session avec Mame Diarra Fall" }).click();
  await expect(page).toHaveURL(/tisseur=mame/);
  await expect(page.getByLabel("Thème de la session")).toHaveValue("Métiers de la santé");
});

test("le tisseur dépose un support pour sa prochaine session", async ({ page }) => {
  await page.goto("/intervenant/supports");
  await page.getByLabel("Déposer un support (facultatif)").setInputFiles({ name: "droit-du-travail.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4") });
  await expect(page.locator(".m-fichier")).toContainText("droit-du-travail.pdf");
  await page.goto("/intervenant/sessions?vue=passees");
  await expect(page.locator(".m-ligne").first()).toContainText("jeunes présents");
});
