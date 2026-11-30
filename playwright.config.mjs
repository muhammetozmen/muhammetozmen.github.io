import { existsSync } from "node:fs"
import { defineConfig, devices } from "@playwright/test"

const PORT = 4321
const chromiumPath = process.env.CHROMIUM_PATH || "/usr/bin/chromium"

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    // Yerelde sistem Chromium'u kullanılır (CHROMIUM_PATH ile değişir); CI'da Playwright kendi tarayıcısını kurar.
    launchOptions: !process.env.CI && existsSync(chromiumPath) ? { executablePath: chromiumPath } : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Serves the existing production build in dist/; run `npm run build` first.
  webServer: {
    command: `npx astro preview --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
