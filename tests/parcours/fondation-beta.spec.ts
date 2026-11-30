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

  test("l'assistant s'ouvre en panneau (Ctrl K), calcule les émargés de l'UGB et mène à la vraie page", async ({ page }) => {
    await page.goto("/fondation");
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Control+k");
    const panneau = page.getByRole("dialog", { name: "Votre assistant" });
    await expect(panneau).toBeVisible();
    await expect(panneau.getByLabel("Votre question")).toBeFocused();
    await panneau.getByLabel("Votre question").fill("combien d'étudiants émargés à l'UGB ?");
    await panneau.getByRole("button", { name: "Envoyer" }).click();
    await expect(panneau.getByText("371 étudiants")).toBeVisible();
    await expect(page).toHaveURL(/\/fondation$/);
    await panneau.getByLabel("Votre question").fill("quelle est la météo ?");
    await panneau.getByRole("button", { name: "Envoyer" }).click();
    await expect(panneau.getByText("Je n'ai pas encore la réponse")).toBeVisible();
    await panneau.getByRole("link", { name: "Ouvrir la fiche de l'UGB" }).click();
    await expect(page).toHaveURL(/\/fondation\/etablissements\/ugb$/);
    await expect(panneau).toBeHidden();
  });

  test("la cloche ouvre un panneau de notifications, sans quitter la page", async ({ page }) => {
    await page.goto("/fondation");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: /Notifications, \d+ non lue/ }).click();
    const panneau = page.getByRole("region", { name: "Vos notifications" });
    await expect(panneau).toBeVisible();
    await expect(page).toHaveURL(/\/fondation$/);
    await page.keyboard.press("Escape");
    await expect(panneau).toBeHidden();
    await page.getByRole("button", { name: /Notifications/ }).click();
    await panneau.getByRole("link").first().click();
    await expect(page).not.toHaveURL(/\/fondation$/);
  });

  test("pas de débordement horizontal à 375 px @mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const url of ["/fondation/agenda/nouvelle", "/fondation/administration", "/fondation/administration/parametres", "/fondation/bailleurs", "/bailleur", "/bailleur/demandes/nouvelle", "/bailleur/programmes", "/entreprise/proposer"]) {
      await page.goto(url);
      const largeur = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(largeur, url).toBeLessThanOrEqual(375);
    }
  });

  test("un seul espace Établissement : les anciennes adresses y mènent, le sélecteur change de type", async ({ page }) => {
    await page.goto("/universite/demandes/0142");
    await expect(page).toHaveURL(/\/etablissement\/demandes\/0142$/);
    await page.goto("/ecole/eleves");
    await expect(page).toHaveURL(/\/etablissement\/eleves$/);
    await page.goto("/etablissement");
    await expect(page.locator("h1")).toContainText("Bonjour Madame Lemare");
    const menu = page.getByRole("navigation", { name: "Menu principal" });
    await expect(menu.getByRole("link", { name: "Mes élèves" })).toHaveCount(0);
    await menu.getByLabel("Établissement de démonstration").selectOption("manguiers");
    await expect(page.locator("h1")).toContainText("merci d'ouvrir des portes à vos élèves");
    await expect(menu.getByRole("link", { name: "Mes élèves" })).toBeVisible();
  });

  test("le mécène voit où va son soutien : parité, âges, terrain, visites", async ({ page }) => {
    await page.goto("/bailleur");
    await expect(page.locator("h1")).toContainText("Bonjour Monsieur Diaw");
    await expect(page.getByText("Filles et jeunes femmes").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Qui sont les jeunes rencontrés" })).toBeVisible();
    await expect(page.locator(".mc-fiche").first()).toBeVisible();
    await page.getByRole("link", { name: /Prévenir de ma visite/ }).first().click();
    await expect(page).toHaveURL(/sujet=visite/);
    await expect(page.getByRole("textbox").last()).toHaveValue(/passer saluer les jeunes/);
  });
});
