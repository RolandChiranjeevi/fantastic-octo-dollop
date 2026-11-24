import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e/tests",
  use: { baseURL: process.env.BASE_URL ?? "https://www.saucedemo.com" },
});
