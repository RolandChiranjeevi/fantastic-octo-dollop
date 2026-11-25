import { test, expect } from '@playwright/test';

test('Lazy Load page shows no Loading entry after scrolling to the end @SD-106', async ({ page }) => {
  await page.goto('/dynamic-catalog-lazy-load.html');
  await page.keyboard.press('End');
  await expect(page.getByText('Loading')).toHaveCount(0, { timeout: 10000 });
});
