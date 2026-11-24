import { defineConfig } from "@playwright/test";

const STATE = "playwright/.auth/user.json";
const baseURL = process.env.BASE_URL ?? "https://www.saucedemo.com";

// Specs outside e2e/tests/login start signed in (the "setup" project saves the session once).
// Specs in e2e/tests/login start signed out. Neither kind holds a credential.
export default defineConfig({
  use: { baseURL },
  projects: [
    { name: "setup", testDir: "e2e/support", testMatch: /auth\.setup\.ts/ },
    {
      name: "logged-in",
      testDir: "e2e/tests",
      testIgnore: /login\//,
      dependencies: ["setup"],
      use: { storageState: STATE },
    },
    { name: "logged-out", testDir: "e2e/tests", testMatch: /login\// },
  ],
});
