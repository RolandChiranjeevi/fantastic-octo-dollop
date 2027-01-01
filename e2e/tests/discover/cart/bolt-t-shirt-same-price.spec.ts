import { test, expect } from "@playwright/test";

test("k46: Bolt T-Shirt har samma pris i listan och i varukorgen @SD-282", async ({ page }) => {
  const addButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
  const removeButton = page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]');

  await test.step("The product list shows $15.99 for the Bolt T-Shirt", async () => {
    await page.goto("/inventory.html");
    // The button and the price share the same parent element.
    await expect(addButton.locator("..")).toContainText("$15.99");
  });

  await test.step("Add the Bolt T-Shirt to the cart and see the button change to Remove", async () => {
    await addButton.click();
    await expect(removeButton).toHaveText("Remove");
  });

  await test.step("The cart has one line, the Bolt T-Shirt for $15.99", async () => {
    await page.getByRole("button", { name: "Cart, 1 items" }).click();
    await expect(page).toHaveURL("/cart.html");
    await expect(page.getByRole("button", { name: "Remove", exact: true })).toHaveCount(1);
    await expect(page.getByText("Sauce Labs Bolt T-Shirt", { exact: true })).toBeVisible();
    await expect(page.getByText("$15.99", { exact: true })).toBeVisible();
  });
});
