import { test, expect } from "@playwright/test";

test("The login page has an h1 and a visible label on each field @SD-164", async () => {
  test.fixme(true, "TODO: a person decides whether the login needs an h1 and visible labels; today it has two h4 and placeholders only");
  // 1. Open https://saucedemo.com/ : exactly one h1.
  // 2. Look at Username and Password while empty: each has a visible label that stays when text is typed.
});
