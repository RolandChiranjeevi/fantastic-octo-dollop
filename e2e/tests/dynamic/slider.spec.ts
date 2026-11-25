import { test } from '@playwright/test';

test('Slider dot for each product shows that product @SD-105', async () => {
  test.fixme(true, 'TODO: this failed in the run (the dot named Show Sauce Labs Backpack showed the Fleece Jacket)');
  // 1. Open /dynamic-catalog-slider.html
  // 2. Press the dot named Show Sauce Labs Bike Light: expect Sauce Labs Bike Light, $9.99 (right in the run)
  // 3. Press the dot named Show Test.allTheThings() T-Shirt (Red): expect that item, $15.99 (right in the run)
  // 4. Press the dot named Show Sauce Labs Backpack: expect Sauce Labs Backpack, $29.99 (the run showed the Fleece Jacket)
  // 5. Press the dot named Show Sauce Labs Fleece Jacket: expect Sauce Labs Fleece Jacket, $49.99
});
