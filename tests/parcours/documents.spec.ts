import { expect, test } from "@playwright/test";

const PAGES = [
  { url: "/documents/lettre-parents", titre: "Autorisation parentale, programme Les tisseurs de destin" },
  { url: "/documents/charte", titre: "Charte du tisseur de destin" },
  { url: "/documents/convention", titre: "Convention entre la Fondation M et l'établissement" },
];

test.describe("Documents de conformité", () => {
  for (const p of PAGES) {
    test(`${p.url} : titre, mention de projet, bouton d'impression, noindex @mobile`, async ({ page }) => {
      await page.goto(p.url);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.titre);
      await expect(page.getByRole("note").first()).toHaveText("Projet, à faire valider par un juriste ou la CDP avant usage");
      await expect(page.getByRole("button", { name: "Imprimer le document" })).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    });
  }

  test("le bouton lance l'impression", async ({ page }) => {
    await page.goto("/documents/charte");
    await page.evaluate(() => {
      (window as unknown as { imprime: number }).imprime = 0;
      window.print = () => {
        (window as unknown as { imprime: number }).imprime++;
      };
    });
    await page.getByRole("button", { name: "Imprimer le document" }).click();
    expect(await page.evaluate(() => (window as unknown as { imprime: number }).imprime)).toBe(1);
  });

  test("depuis l'import des élèves, le lien mène à la lettre aux parents", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-etablissement", "manguiers"));
    await page.goto("/etablissement/eleves/import");
    await page.getByRole("link", { name: "Télécharger le modèle de lettre aux parents" }).click();
    await expect(page).toHaveURL(/\/documents\/lettre-parents$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(PAGES[0].titre);
    await expect(page.getByText("Coupon-réponse, à rendre à l'établissement")).toBeVisible();
  });

  test("la liste des élèves, l'inscription du tisseur et les paramètres y renvoient", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-etablissement", "manguiers"));
    await page.goto("/etablissement/eleves");
    await expect(page.getByRole("link", { name: "Télécharger le modèle de lettre aux parents" })).toHaveAttribute("href", "/documents/lettre-parents");
    await page.goto("/inscription/intervenant/engagement");
    await expect(page.getByRole("link", { name: "Lire la charte complète" })).toHaveAttribute("href", "/documents/charte");
    await page.goto("/fondation/administration/parametres");
    const section = page.getByRole("region", { name: "Documents de conformité" });
    await expect(section.getByRole("link")).toHaveCount(3);
    await expect(section.getByText("Registre des traitements")).toBeVisible();
    await expect(section.getByText("Dossier de déclaration à la CDP")).toBeVisible();
  });
});
