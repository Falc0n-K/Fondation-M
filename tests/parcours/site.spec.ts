import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const AXE = readFileSync(require.resolve("axe-core"), "utf8");

/** Violations WCAG A et AA relevées par axe-core sur la page affichée. */
async function violations(page: Page) {
  await page.addScriptTag({ content: AXE });
  return page.evaluate(async () => {
    // @ts-expect-error axe est injecté juste avant
    const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] });
    return r.violations.map((v: { id: string; nodes: { target: string[] }[] }) => `${v.id} : ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
  });
}

/** Données structurées de la page, lues et vérifiées comme JSON. */
async function jsonLd(page: Page) {
  const blocs = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blocs.flatMap((b) => [JSON.parse(b)].flat()) as { "@type": string; [k: string]: unknown }[];
}

// Site public : structure (un seul h1), mobile sans débordement, sommaire légal et cookies.
const PAGES = [
  "/",
  "/la-fondation",
  "/universites",
  "/devenir-tisseur",
  "/recits",
  "/recits/au-bord-de-la-mer",
  "/recits/satisfaits-de-leur-rencontre",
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

  test("structure commune : en-tête, contenu, pied, lien d'évitement, aucune image cassée", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-cookies", "Refuser"));
    for (const chemin of PAGES) {
      await page.goto(chemin);
      await expect(page.getByRole("banner"), chemin).toHaveCount(1);
      await expect(page.getByRole("main"), chemin).toHaveCount(1);
      await expect(page.getByRole("contentinfo"), chemin).toHaveCount(1);
      await expect(page.locator('a[href="#"]'), chemin).toHaveCount(0);
      await expect(page.getByText("Cliquer pour ajouter votre photo"), chemin).toHaveCount(0);
      // Images déjà chargées (le bandeau et ce qui est visible) : aucune ne doit être vide.
      const cassees = await page.evaluate(() =>
        [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute("src")).map((i) => i.src),
      );
      await expect(page.locator("img:not([src])"), chemin).toHaveCount(0);
      expect(cassees, chemin).toEqual([]);
    }
    await page.goto("/");
    await page.keyboard.press("Tab");
    const evitement = page.getByRole("link", { name: "Aller au contenu" });
    await expect(evitement).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });

  test("aucune violation WCAG A ou AA (axe-core)", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("fm-cookies", "Refuser"));
    for (const chemin of PAGES) {
      await page.goto(chemin);
      expect(await violations(page), chemin).toEqual([]);
    }
  });

  test("données structurées : organisation, récit, questions fréquentes, fil d'Ariane", async ({ page }) => {
    await page.goto("/");
    const accueil = await jsonLd(page);
    expect(accueil.map((x) => x["@type"])).toEqual(expect.arrayContaining(["NGO", "WebSite"]));
    await page.goto("/recits/au-bord-de-la-mer");
    const recit = await jsonLd(page);
    const article = recit.find((x) => x["@type"] === "Article");
    expect(article?.headline).toBe("Au bord de la mer, une classe pas comme les autres");
    expect(article?.datePublished).toBe("2026-11-12");
    expect(recit.some((x) => x["@type"] === "BreadcrumbList")).toBe(true);
    await page.goto("/questions");
    const faq = (await jsonLd(page)).find((x) => x["@type"] === "FAQPage") as { mainEntity: unknown[] } | undefined;
    expect(faq?.mainEntity.length).toBeGreaterThanOrEqual(6);
  });

  test("chaque récit a sa page, l'ancienne adresse redirige, le filtre se garde dans l'adresse", async ({ page }) => {
    await page.goto("/recits/article");
    await expect(page).toHaveURL(/\/recits\/au-bord-de-la-mer$/);
    await page.goto("/recits");
    const liens = page.locator("main .s-news-lien");
    const n = await liens.count();
    expect(n).toBeGreaterThanOrEqual(6);
    const adresses = new Set<string>();
    for (let i = 0; i < n; i++) adresses.add((await liens.nth(i).getAttribute("href")) ?? "");
    expect(adresses.size, "une adresse différente par récit").toBe(n);
    await page.getByRole("button", { name: "Portraits" }).click();
    await expect(page).toHaveURL(/categorie=portraits/);
    await expect(page.getByRole("button", { name: "Portraits" })).toHaveAttribute("aria-pressed", "true");
    await expect(liens).toHaveCount(2);
    await page.reload();
    await expect(liens).toHaveCount(2);
    const titre = (await liens.first().innerText()).trim();
    await liens.first().click();
    await expect(page.locator("h1")).toHaveText(titre);
    await expect(page).toHaveURL(/\/recits\/[a-z-]+$/);
    await expect(page.getByText("À lire aussi")).toBeVisible();
  });

  test("le lien « Lire son histoire » mène au portrait d'Aïssatou", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Lire son histoire" }).click();
    await expect(page.locator("h1")).toContainText("Aïssatou");
  });

  test("les chiffres de l'accueil et de Soutenir viennent du moteur", async ({ page }) => {
    await page.goto("/");
    const stats = page.locator(".s-stats");
    await expect(stats).toContainText("1 446");
    await expect(stats).toContainText("jeunes ont rencontré un professionnel");
    await expect(stats).toContainText("42");
    await expect(stats).toContainText("sessions dans 6 établissements");
    await expect(stats).toContainText("9 / 10");
    await page.goto("/soutenir");
    await expect(page.getByRole("figure")).toContainText("1 446");
    await expect(page.getByRole("figure")).toContainText("95 %");
  });

  test("le formulaire de contact vérifie les champs, puis mène à la confirmation", async ({ page }) => {
    await page.goto("/contact?profil=partenaire");
    await expect(page.getByLabel("Vous êtes")).toHaveValue("partenaire");
    await page.getByRole("button", { name: "Envoyer le message" }).click();
    await expect(page).toHaveURL(/\/contact\?profil=partenaire$/);
    await expect(page.getByLabel("Nom")).toBeFocused();
    await expect(page.getByLabel("Nom")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Indiquez votre nom")).toBeVisible();
    await page.getByLabel("Nom").fill("Binta Sall");
    await expect(page.getByText("Indiquez votre nom")).toHaveCount(0);
    await page.getByLabel("E-mail").fill("binta");
    await page.getByLabel("Message").focus();
    await expect(page.getByText("Indiquez une adresse e-mail complète")).toBeVisible();
    await page.getByLabel("E-mail").fill("binta.sall@fonds-teranga.sn");
    await page.getByLabel("Message").fill("Nous aimerions financer des sessions à Saint-Louis.");
    await page.getByRole("button", { name: "Envoyer le message" }).click();
    await expect(page).toHaveURL(/\/contact\/merci$/);
  });

  test("plan du site et robots.txt suivent les récits et protègent les espaces", async ({ request }) => {
    const plan = await (await request.get("/sitemap.xml")).text();
    expect(plan).toContain("/recits/au-bord-de-la-mer");
    expect(plan).toContain("/recits/aissatou-choisir-sa-voie");
    expect(plan).not.toContain("/recits/article");
    expect(plan).not.toContain("/contact/merci");
    const robots = await (await request.get("/robots.txt")).text();
    for (const d of ["/fondation", "/documents", "/etudiant"]) expect(robots).toContain(`Disallow: ${d}`);
  });

  test("le menu mobile propose aussi la connexion et le soutien @mobile", async ({ browser }) => {
    const contexte = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await contexte.newPage();
    await page.goto("/");
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    const menu = page.getByRole("navigation", { name: "Navigation principale" });
    await expect(menu.getByRole("link", { name: "Se connecter" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu.getByRole("link", { name: "Se connecter" })).toBeHidden();
    await contexte.close();
  });

  test("le site public ne charge pas la démonstration des espaces", async ({ page }) => {
    const scripts: string[] = [];
    page.on("response", async (r) => {
      if (r.request().resourceType() === "script" && r.url().includes("/_next/static/")) scripts.push(await r.text());
    });
    await page.goto("/", { waitUntil: "networkidle" });
    expect(scripts.some((s) => s.includes("fm-demo-v3"))).toBe(false);
  });
});
