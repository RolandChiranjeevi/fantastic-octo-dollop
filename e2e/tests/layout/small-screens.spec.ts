import { test, expect } from '@playwright/test';

test('The login error is fully visible at 390 wide @SD-90', async () => {
  test.fixme(true, 'TODO: needs a visual check: whether the text is cut off cannot be told from the page text');
  // 1. At 390x844 type a made-up user and a wrong password and press Login.
  // 2. The whole message should be visible, with no line cut off.
});
