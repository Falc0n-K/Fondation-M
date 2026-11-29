import { expect, test } from "@playwright/test";

test.describe("Étudiant", () => {
  test("l'avis anonyme ne présélectionne aucune note @mobile", async ({ page }) => {
    await page.goto("/etudiant/evaluation");
    await expect(page.locator(".x-stars label.on")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Choisis une note pour continuer" })).toBeDisabled();
    await page.getByLabel("4 sur 5").check({ force: true });
    await expect(page.getByRole("button", { name: "Continuer" })).toBeEnabled();
  });
});
