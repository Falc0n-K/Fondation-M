import { expect, test } from "@playwright/test";

// Site public : structure (un seul h1), mobile sans débordement, sommaire légal et cookies.
const PAGES = [
  "/",
  "/la-fondation",
  "/universites",
  "/devenir-tisseur",
  "/recits",
  "/recits/article",
  "/soutenir",
  "/questions",
  "/contact",
  "/contact/merci",
  "/mentions-legales",
];

test.describe("Site public", () => {
  for (const chemin of PAGES) {
    test(`un seul h1, un titre et une description : ${chemin}`, async ({ page }) => {
      await page.goto(chemin);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Fondation M/);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(40);
    });
  }

  test("aucun débordement horizontal à 375 px @mobile", async ({ browser }) => {
    const contexte = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await contexte.newPage();
    for (const chemin of PAGES) {
      await page.goto(chemin);
      const fautes = await page.evaluate(() => {
        const largeur = document.documentElement.clientWidth;
        const hors: string[] = [];
        if (document.documentElement.scrollWidth > largeur) hors.push("document");
        for (const e of document.querySelectorAll<HTMLElement>(".s *")) {
          // Décor qui déborde volontairement, photo de fond rognée, tableau dans sa zone de défilement
          if (e.closest(".s-weave, .s-table-defile") || e.classList.contains("s-hero-img")) continue;
          const style = getComputedStyle(e);
          const r = e.getBoundingClientRect();
          if (style.display === "none" || style.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
          if (r.right > largeur + 1 || r.left < -1) hors.push(`${e.tagName.toLowerCase()}.${e.className} (${Math.round(r.left)} à ${Math.round(r.right)})`);
        }
        return hors.slice(0, 5);
      });
      expect(fautes, `débordement sur ${chemin}`).toEqual([]);
    }
    await contexte.close();
  });

  test("le menu burger s'ouvre et mène aux pages @mobile", async ({ browser }) => {
    const contexte = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await contexte.newPage();
    await page.goto("/soutenir");
    const burger = page.getByRole("button", { name: "Ouvrir le menu" });
    await expect(burger).toBeVisible();
    await burger.click();
    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Récits" }).click();
    await expect(page).toHaveURL(/\/recits$/);
    await contexte.close();
  });

  test("les ancres du sommaire légal mènent aux bonnes sections", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-cookies", "Refuser"));
    await page.goto("/mentions-legales");
    await expect(page.getByRole("note").filter({ hasText: "Projet de textes, à faire valider par un juriste" })).toBeVisible();
    const sommaire = page.getByRole("navigation", { name: "Sommaire de la page" });
    const liens = sommaire.getByRole("link");
    const n = await liens.count();
    expect(n).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < n; i++) {
      const lien = liens.nth(i);
      const texte = (await lien.innerText()).trim();
      const ancre = (await lien.getAttribute("href")) ?? "";
      expect(ancre).toMatch(/^#[a-z-]+$/);
      const cible = page.locator(ancre);
      await expect(cible, `cible de « ${texte} »`).toHaveCount(1);
      expect(["H2", "H3"]).toContain(await cible.evaluate((e) => e.tagName));
      await expect(cible).toContainText(texte);
      await lien.click();
      await expect(page).toHaveURL(new RegExp(`${ancre}$`));
      await expect(cible).toBeInViewport();
    }
    // Les trois sections demandées existent
    for (const [id, titre] of [
      ["mentions-legales", "Mentions légales"],
      ["confidentialite", "Politique de confidentialité"],
      ["cookies", "Cookies"],
    ]) {
      await expect(page.locator(`h2#${id}`)).toContainText(titre);
    }
  });

  test("le pied de page mène à la confidentialité, et « Gérer les cookies » rouvre le bandeau", async ({ page }) => {
    await page.goto("/questions");
    const bandeau = page.getByRole("dialog", { name: "Cookies" });
    await expect(bandeau).toBeVisible();
    await bandeau.getByRole("button", { name: "Refuser" }).click();
    await expect(bandeau).toBeHidden();
    await page.reload();
    await expect(bandeau).toBeHidden();
    await page.getByRole("button", { name: "Gérer les cookies" }).first().click();
    await expect(bandeau).toBeVisible();
    await bandeau.getByRole("link", { name: "En savoir plus" }).click();
    await expect(page).toHaveURL(/\/mentions-legales#cookies$/);
    await page.goto("/questions");
    await page.getByRole("contentinfo").first().getByRole("link", { name: "Confidentialité" }).click();
    await expect(page).toHaveURL(/\/mentions-legales#confidentialite$/);
    await expect(page.locator("#confidentialite")).toBeInViewport();
  });
});
