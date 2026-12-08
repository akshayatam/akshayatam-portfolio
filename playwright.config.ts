import { defineConfig, devices } from "@playwright/test";
import { env } from "node:process";

const isCI = Boolean(env["CI"]);
const baseURL = "http://localhost:3000";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "**/*.spec.ts",

  fullyParallel: true,
  forbidOnly: isCI,
  retries: 0,
  workers: 2,

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "off",
  },

  projects: [
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "chromium-mobile",
      use: {
        ...devices["Pixel 7"],
      },
    },
  ],

  webServer: {
    command: "npm run preview -- --port 3000 --strictPort",
    url: `${baseURL}/privacy`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
