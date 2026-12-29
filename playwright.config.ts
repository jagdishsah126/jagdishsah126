import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3124";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    contextOptions: { reducedMotion: "reduce" },
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3124",
    url: baseURL,
  },
});
