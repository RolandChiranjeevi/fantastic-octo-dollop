import { test, expect } from "@playwright/test";

test("The products page lists the products with their prices @SD-165", async ({ page }) => {
  await page.goto("/inventory.html");
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
  await expect(page.getByText("$29.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$9.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$49.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$7.99", { exact: true })).toBeVisible();
});
