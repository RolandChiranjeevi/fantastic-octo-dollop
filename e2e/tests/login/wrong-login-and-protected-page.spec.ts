import { test, expect } from "@playwright/test";

test("A protected page is refused without a session @SD-139", async ({ page }) => {
  await page.goto("/inventory.html");
  await expect(page.getByText("You can only access '/inventory.html' when you are logged in.")).toBeVisible();
});

test("A made-up wrong login is refused @SD-139", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="username"]').fill("nobody_here");
  await page.locator('[data-test="password"]').fill("wrong-password-123");
  await page.locator('[data-test="login-button"]').click();
  await expect(page.getByText("Username and password do not match any user in this service")).toBeVisible();
});
