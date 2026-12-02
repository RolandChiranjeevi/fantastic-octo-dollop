import { test, expect } from "@playwright/test";

test("The slider page names a dot for each of its six items @SD-169", async ({ page }) => {
  await page.goto("/dynamic-catalog-slider.html");
  await expect(page.getByText("Dynamic Catalog - Slider", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Show / })).toHaveCount(6);
  await expect(page.getByRole("button", { name: "Show Sauce Labs Backpack" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Show Sauce Labs Fleece Jacket" })).toBeVisible();
});
