import { test, expect } from "@playwright/test";

test("The login form shows Username, Password and Login, and typing sends nothing @SD-160", async () => {
  test.fixme(true, "TODO: a person decides whether the POSTs to events.backtrace.io that followed typing are allowed; a spec written here may not watch network traffic");
  // 1. Open https://saucedemo.com/ : a form with Username, Password and a Login button.
  // 2. Type a made-up value in Username, then in Password, without pressing Login or Enter: no POST is sent.
});
