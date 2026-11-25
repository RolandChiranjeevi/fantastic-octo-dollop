import { test, expect } from '@playwright/test';

test('The footer is as wide as the page at 820 px @SD-121', async ({ page }) => {
  test.fail(true, 'BUG: the footer is about half the page width and sits mid-page at tablet size'); // passes while the bug is there; goes red when it is fixed, then remove this line
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto('/inventory-item.html?id=1');
  await expect(page.getByText('Sauce Labs Bolt T-Shirt').first()).toBeVisible();
  const box = await page.getByRole('contentinfo').boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(800);
});
