import { test as setup, expect } from "@playwright/test";

// Written and owned by a person. The agent never edits e2e/support (see TESTPILOT.md).
setup("sign in once", async ({ page }) => {
  const user = process.env.SAUCE_USER;
  const password = process.env.SAUCE_PASSWORD;
  if (!user || !password) throw new Error("Set SAUCE_USER and SAUCE_PASSWORD (the demo user is shown on the login page)");
  await page.goto("/");
  await page.getByRole("textbox", { name: "Username" }).fill(user);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: "playwright/.auth/user.json" });
});
