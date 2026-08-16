import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

// The Claude remote sandbox pre-installs Chromium outside Playwright's
// versioned browser cache; fall back to it when present so e2e runs without
// a network fetch. CI installs the matching browser normally.
const sandboxChromium = "/opt/pw-browsers/chromium";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:3000",
  },
  webServer: {
    command: "pnpm start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        launchOptions:
          !process.env.CI && existsSync(sandboxChromium)
            ? { executablePath: sandboxChromium }
            : {},
      },
    },
  ],
});
