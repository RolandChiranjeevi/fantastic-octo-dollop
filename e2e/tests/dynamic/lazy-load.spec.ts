import { test } from '@playwright/test';

test('Lazy Load page shows no Loading entry after scrolling to the end @SD-106', async () => {
  test.fixme(true, 'TODO: the list keeps growing after End (CI saw Loading entries go 6, 4, 4 in 10 s); a person decides what "done" means');
  // 1. Open the Lazy Load page and press End.
  // 2. Entries that said Loading should now show products.
});
