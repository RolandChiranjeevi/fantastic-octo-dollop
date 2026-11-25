import { test, expect } from "@playwright/test";

test("Continue Shopping goes back to the products @SD-136", async ({ page }) => {
  await page.goto("/cart.html");
  await page.locator('[data-test="continue-shopping"]').click();
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
});
