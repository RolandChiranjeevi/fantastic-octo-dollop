import { test, expect } from "@playwright/test";

test("Enter in the last name field goes on to the overview like Continue @SD-132", async ({ page }) => {
  test.fail(true, "BUG: Enter in the last name field opened /cart.html and dropped the typed values instead of opening the overview");
  await page.goto("/checkout-step-one.html");
  await page.getByPlaceholder("First Name").fill("Test");
  await page.getByPlaceholder("Zip/Postal Code").fill("12345");
  await page.getByPlaceholder("Last Name").fill("Person");
  await page.getByPlaceholder("Last Name").press("Enter");
  await expect(page).toHaveURL(/checkout-step-two/);
});
