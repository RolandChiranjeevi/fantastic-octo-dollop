import { test, expect } from "@playwright/test";

test("A login with both fields empty asks for the username @SD-138", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="login-button"]').click();
  await expect(page.getByText("Username is required")).toBeVisible();
});
