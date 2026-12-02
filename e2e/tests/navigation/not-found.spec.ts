import { test, expect } from "@playwright/test";

test("An unknown address shows a not-found page, not a blank page @SD-163", async ({ page }) => {
  test.fail(true, "BUG: an unknown address showed a completely empty page");
  await page.goto("/testpilot-does-not-exist");
  await expect(page.getByText("not found", { exact: false })).toBeVisible();
});
