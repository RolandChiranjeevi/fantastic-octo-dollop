import { test, expect } from "@playwright/test";

test("The item page can add the item to the cart @SD-134", async ({ page }) => {
  await page.goto("/inventory-item.html?id=4");
  await expect(page.getByText("$29.99")).toBeVisible();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("button", { name: "Remove" })).toBeVisible();
});
