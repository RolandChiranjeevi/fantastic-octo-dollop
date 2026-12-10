import { test as setup, expect } from "@playwright/test";

// Written and owned by a person. The agent never edits e2e/support (see TESTPILOT.md).
setup("sign in once", async ({ page }) => {
  // TESTBENCH_* comes from the release check's run_tests.py (the project's default test account).
  const user = process.env.SAUCE_USER ?? process.env.TESTBENCH_USERNAME;
  const password = process.env.SAUCE_PASSWORD ?? process.env.TESTBENCH_PASSWORD;
  if (!user || !password) throw new Error("Set SAUCE_USER and SAUCE_PASSWORD, or TESTBENCH_USERNAME and TESTBENCH_PASSWORD (the demo user is shown on the login page)");
  await page.goto("/");
  await page.getByRole("textbox", { name: "Username" }).fill(user);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: "playwright/.auth/user.json" });
});
