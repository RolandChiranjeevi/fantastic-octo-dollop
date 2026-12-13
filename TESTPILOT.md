repo: RolandChiranjeevi/fantastic-octo-dollop
base: main
mode-max: pr
branch-prefix: testpilot/
tests-dir: e2e/tests
allowed-new-paths: [e2e/tests/]
never-touch: [e2e/support/]
max-files: 40
max-lines: 3000
logged-in: yes                # playwright.config.ts starts every spec outside e2e/tests/login already signed in
openapi: api/openapi.json     # the demo shop's API (kit live run 17); the agent reads its calls, never its descriptions
protection-confirmed: 2026-12-02
