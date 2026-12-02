import { test, expect } from "@playwright/test";

test("An item page shows its product's name, text and price @SD-168", async ({ page }) => {
  await page.goto("/inventory-item.html?id=4");
  await expect(page.getByText("Sauce Labs Backpack", { exact: true })).toBeVisible();
  await expect(page.getByText("$29.99", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Back to products" })).toBeVisible();
});
