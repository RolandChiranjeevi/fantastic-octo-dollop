import { test, expect } from "@playwright/test";

test("An unknown address shows a not-found page, not a blank page @SD-163", async () => {
  test.fixme(true, "TODO: a person decides what an unknown address should show; today it answers 404 with a blank page");
  // 1. Open https://saucedemo.com/testpilot-does-not-exist : a page that says the address was not found, with a link to the start, and no stack trace or version.
});
