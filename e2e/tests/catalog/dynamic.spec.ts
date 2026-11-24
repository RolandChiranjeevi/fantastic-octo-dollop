import { test, expect } from '@playwright/test';

test('Lazy Load and Spinner show their products after loading @SD-88', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Open Dynamic Catalog, Lazy Load and wait: products show, Sauce Labs Bike Light $9.99 first.
  // 2. Open Spinner: a spinner first, then the product list.
});

test('A chosen slider dot keeps its product @SD-89', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // Open Slider and press the dot for Test.allTheThings() T-Shirt (Red): it should stay for at least 3 seconds.
});
