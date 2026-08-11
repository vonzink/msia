import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:3407",
    trace: "on-first-retry",
  },
  webServer: {
    command: "PORT=3407 npm run dev",
    url: "http://127.0.0.1:3407",
    reuseExistingServer: !process.env.CI,
  },
});
