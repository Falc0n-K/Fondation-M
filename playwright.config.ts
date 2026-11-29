import { defineConfig, devices } from "@playwright/test";

// Parcours de bout en bout, rejoués à la fin de chaque lot.
// Lancer `npm run build` puis `npm run test:parcours` (le serveur de production démarre seul).
const PORT = Number(process.env.PORT_PARCOURS ?? 3200);

export default defineConfig({
  testDir: "tests/parcours",
  timeout: 30_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  projects: [
    { name: "bureau", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["iPhone 13"], browserName: "chromium" }, grep: /@mobile/ },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/connexion`,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
