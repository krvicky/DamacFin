import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://localhost:3333",
    screenshot: "only-on-failure",
    viewport: { width: 1440, height: 900 },
  },
  reporter: [["list"], ["html", { open: "never" }]],
});
