import { expect, test } from "@playwright/test";

// Qualité : aucune page clé ne déborde en largeur sur tablette, et une adresse inconnue
// mène à une page introuvable chaleureuse.
const PAGES = [
  "/fondation",
  "/fondation/demandes",
  "/fondation/agenda",
  "/fondation/agenda?vue=mois",
  "/fondation/intervenants",
  "/fondation/etablissements",
  "/fondation/impact",
  "/etablissement",
  "/etablissement/demandes",
  "/etablissement/sessions",
  "/etablissement/eleves",
  "/intervenant",
  "/bailleur",
  "/entreprise",
];
// Tablettes en portrait et en paysage.
const ECRANS = [
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 1024, height: 768 },
  { width: 1024, height: 1366 },
];

test.describe("Tablette : pas de débordement horizontal", () => {
  for (const ecran of ECRANS) {
    test(`pages clés à ${ecran.width} × ${ecran.height}`, async ({ page }) => {
      await page.setViewportSize(ecran);
      for (const chemin of PAGES) {
        await page.goto(chemin);
        await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
        const depasse = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(depasse, `${chemin} déborde de ${depasse} px à ${ecran.width} px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("le menu latéral devient un rail qu'on peut déplier", async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 1180 });
    await page.goto("/fondation");
    const menu = page.getByRole("navigation", { name: "Menu principal", exact: true });
    expect((await menu.boundingBox())!.width).toBeLessThanOrEqual(80);
    await page.getByRole("button", { name: "Afficher le menu complet" }).click();
    await expect(page.getByRole("button", { name: "Réduire le menu" })).toHaveAttribute("aria-expanded", "true");
    await expect.poll(async () => (await menu.boundingBox())!.width).toBeGreaterThan(200);
  });
});

test("une adresse inconnue affiche la page introuvable", async ({ page }) => {
  const reponse = await page.goto("/ce-fil-n-existe-pas");
  expect(reponse?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Ce fil-là ne mène nulle part/);
  await expect(page.getByRole("link", { name: "Me connecter à mon espace" })).toHaveAttribute("href", "/connexion");
  await expect(page.getByRole("link", { name: "Découvrir Les tisseurs de destins" })).toHaveAttribute("href", "/");
});
