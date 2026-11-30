import { expect, test } from "@playwright/test";

const PDF = { name: "lettre-designation.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n% lettre signée\n") };

test.describe("Inscription et profils", () => {
  test("une université s'inscrit avec une adresse hors domaine, la Fondation vérifie avant de valider", async ({ page }) => {
    await page.goto("/inscription/universite");
    // Champs vides au départ : aucune personne existante pré-remplie.
    await expect(page.getByLabel("Nom de l'université")).toHaveValue("");
    await page.getByRole("button", { name: "Continuer vers le référent" }).click();
    await expect(page.getByText("Indiquez le nom de l'université.")).toBeVisible();
    await page.getByLabel("Nom de l'université").fill("Université du Sine Saloum");
    await page.getByLabel("Sigle (facultatif)").fill("USSEIN");
    await page.getByLabel("Domaine de l'université").fill("ussein.edu.sn");
    await page.getByLabel("Étudiants concernés").selectOption("Moins de 500");
    await page.getByLabel("Ville", { exact: true }).fill("Kaolack");
    await page.getByRole("button", { name: "Continuer vers le référent" }).click();

    await expect(page).toHaveURL(/universite\/referent/);
    await page.getByLabel("Prénom").fill("Aïda");
    await page.getByLabel("Nom", { exact: true }).fill("Ndour");
    await page.getByLabel("Fonction").fill("Chargée de l'insertion");
    await page.getByLabel("E-mail professionnel").fill("aida.ndour@gmail.com");
    await expect(page.getByText("Cette adresse n'est pas au domaine ussein.edu.sn.")).toBeVisible();
    await page.getByLabel("Mot de passe").fill("un-mot-de-passe-sur");
    await page.getByRole("button", { name: "Continuer vers le justificatif" }).click();

    await expect(page).toHaveURL(/universite\/justificatif/);
    await page.getByRole("button", { name: "Envoyer mon inscription" }).click();
    await expect(page.getByText("Déposez la lettre de désignation, en PDF.")).toBeVisible();
    await expect(page).toHaveURL(/universite\/justificatif/);
    await page.getByLabel("Signée par").selectOption("Le doyen");
    await page.locator("#j-fichier").setInputFiles(PDF);
    await expect(page.getByText("lettre-designation.pdf")).toBeVisible();
    await page.getByLabel("J'accepte la charte des universités partenaires.").check();
    await page.getByRole("button", { name: "Envoyer mon inscription" }).click();
    await expect(page.getByRole("heading", { name: "Merci, Aïda. Nous vérifions votre profil." })).toBeVisible();

    await page.goto("/fondation/reseau/validations");
    const carte = page.locator("article", { hasText: "Université du Sine Saloum" });
    await expect(carte).toContainText("Vérification renforcée");
    await carte.getByRole("link", { name: "Vérifier et valider" }).click();
    await expect(page).toHaveURL(/etablissements\/ussein/);
    await expect(page.getByText("lettre-designation.pdf")).toBeVisible();
    await expect(page.getByText(/aida\.ndour@gmail\.com, hors domaine/)).toBeVisible();
    await expect(page.getByText("Appelez le standard de l'université avant de cocher")).toBeVisible();
    const valider = page.getByRole("button", { name: "Valider l'établissement" });
    await expect(valider).toBeDisabled();
    await page.getByLabel("Rôle du référent vérifié").check();
    await expect(valider).toBeEnabled();
    await valider.click();
    await expect(page.getByRole("status")).toContainText("Université du Sine Saloum est validé");
  });

  test("le tisseur modifie son profil et le retrouve", async ({ page }) => {
    await page.goto("/intervenant/profil");
    await page.waitForLoadState("networkidle");
    const bio = page.getByLabel("Présentation");
    await expect(bio).toHaveValue(/Juriste en droit social/);
    await bio.fill("Juriste en droit social, j'aide les jeunes à lire leur premier contrat sans crainte.");
    await page.getByRole("button", { name: "samedi" }).click();
    await expect(page.getByLabel("Vos disponibilités, en une phrase")).toHaveValue("Libre le jeudi et le samedi");
    await page.getByRole("button", { name: "Enregistrer mon profil" }).click();
    await expect(page.getByRole("status")).toContainText("votre profil est à jour");
    await page.reload();
    await expect(page.getByLabel("Présentation")).toHaveValue(/lire leur premier contrat sans crainte/);
    await expect(page.getByRole("button", { name: "samedi" })).toHaveAttribute("aria-pressed", "true");
  });

  test("le choix du profil n'ouvre aucune inscription libre aux bailleurs", async ({ page }) => {
    await page.goto("/inscription");
    await expect(page.getByText("L'accès se fait sur invitation de la Fondation")).toBeVisible();
    await page.getByLabel(/Un professionnel/).check();
    await expect(page.getByRole("link", { name: "Devenir tisseur de destins" })).toHaveAttribute("href", "/inscription/intervenant");
  });

  test("les écrans du chantier tiennent dans 375 px @mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const url of ["/inscription/universite", "/inscription/universite/justificatif", "/activer/ecole", "/activer/ecole/profil", "/invitation/fondation", "/etablissement/sessions", "/etablissement/sessions/emargement", "/etablissement/presence", "/etablissement/proposer", "/intervenant/profil", "/intervenant/propositions/proposer", "/intervenant/mobile", "/etudiant/session", "/etudiant/evaluation/appris"]) {
      await page.goto(url);
      const deborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(deborde, url).toBe(false);
    }
  });
});
