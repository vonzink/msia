import { defineConfig, devices } from "@playwright/test";

const viewports = {
  mobile: { width: 360, height: 800 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 800 },
  wide: { width: 1440, height: 900 },
} as const;

export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "./output/playwright/phase3/results",
  reporter: "list",
  timeout: 30_000,
  expect: { timeout: 7_500 },
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3407",
    trace: "on-first-retry",
  },
  projects: Object.entries(viewports).map(([name, viewport]) => ({
    name,
    use: {
      ...devices["Desktop Chrome"],
      viewport,
    },
  })),
  webServer: {
    command: "PORT=3407 npm run dev",
    url: "http://127.0.0.1:3407",
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
