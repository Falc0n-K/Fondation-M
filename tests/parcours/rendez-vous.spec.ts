import { expect, test } from "@playwright/test";

// Parcours 3 complet, à travers les espaces : un seul navigateur, donc un seul état de démo.
test("de la demande de l'université à la session planifiée dans l'agenda", async ({ page }) => {
  // Université : demande en 2 étapes
  await page.addInitScript(() => localStorage.setItem("fm-etablissement", "ugb"));
  await page.goto("/etablissement/demandes/nouvelle");
  await page.getByLabel("Thème de la session").selectOption("Droit et insertion");
  await page.getByLabel("Date souhaitée").fill("2026-12-16");
  await page.getByRole("button", { name: "Continuer vers le tisseur" }).click();
  await expect(page.getByLabel("Laisser la Fondation choisir")).toBeChecked();
  const envoyer = page.getByRole("button", { name: "Envoyer la demande à la Fondation" });
  await expect(envoyer).toBeDisabled();
  await page.getByText("J'accepte que la Fondation relaie").click();
  await envoyer.click();
  await expect(page.getByRole("heading", { name: "Merci, votre demande est entre de bonnes mains" })).toBeVisible();
  const id = (await page.getByText(/Demande n° \d{4}/).innerText()).match(/\d{4}/)![0];

  // Fondation : la demande arrive dans la file, on propose Baïla Diallo (droit)
  await page.goto("/fondation/demandes");
  await expect(page.locator("tr", { hasText: `Demande ${id}` })).toContainText("Envoyée");
  await page.goto(`/fondation/demandes/${id}/proposer`);
  await expect(page.locator(".k-card").first()).toContainText("Baïla Diallo");
  await page.getByRole("button", { name: "Proposer Baïla" }).click();
  await expect(page.locator(".m-sous .m-st")).toHaveText("Proposée au tisseur");

  // Tisseur : accepte la proposition
  await page.goto(`/intervenant/propositions?d=${id}`);
  await page.getByRole("button", { name: "Accepter la session" }).click();
  await expect(page.getByRole("status")).toContainText("Merci Baïla");

  // Université : confirme le créneau
  await page.goto(`/etablissement/demandes/${id}`);
  await expect(page.locator(".m-sous .m-st")).toHaveText("À confirmer");
  await page.getByRole("button", { name: "Confirmer le créneau" }).click();
  await expect(page.locator(".m-sous .m-st")).toHaveText("Planifiée");

  // Fondation : la session est dans l'agenda de sa semaine
  await page.goto("/fondation/agenda?date=2026-12-16");
  await page.locator(".ag-ev", { hasText: "Droit et insertion" }).click();
  const carte = page.getByRole("dialog");
  await expect(carte).toContainText("Baïla Diallo");
  await expect(carte).toContainText("Planifiée");
  await carte.getByRole("button", { name: "Fermer", exact: true }).click();
  await page.goto("/fondation/agenda?vue=mois&date=2026-12-01");
  await expect(page.locator(".ag-puce", { hasText: "Droit et insertion" }).first()).toBeVisible();
});

test("alerte d'annulation tardive puis réaffectation", async ({ page }) => {
  await page.goto("/fondation/alertes?vue=annulations");
  await page.getByRole("link", { name: "Réaffecter un tisseur" }).click();
  await page.getByRole("button", { name: /^Proposer / }).click();
  await page.goto("/fondation/alertes?vue=annulations");
  await expect(page.getByText("Rien à signaler")).toBeVisible();
});

test("université : le QR unique passe de l'émargement à l'avis @mobile", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fm-etablissement", "ugb"));
  await page.goto("/etudiant/emargement?s=s0135");
  await page.getByLabel("Prénom et nom").fill("Awa Ndiaye");
  await page.getByLabel("Numéro étudiant").fill("P31 2024 0099");
  await page.getByRole("button", { name: "Je suis présent" }).click();
  await expect(page.getByText("Ta présence est enregistrée")).toBeVisible();
  await page.goto("/etablissement/sessions/qr");
  await expect(page.locator(".m-kpi2", { hasText: "Présents émargés" }).locator(".m-big")).toHaveText("1");
  await page.getByRole("button", { name: "Clore l'émargement et ouvrir les avis" }).click();
  await page.goto("/etudiant/emargement?s=s0135");
  await expect(page.getByRole("link", { name: "Donner mon avis" })).toBeVisible();
});
