# Playwright Exercise: Sauce Demo

End-to-end UI tests for [Sauce Demo](https://www.saucedemo.com), written in TypeScript with [Playwright](https://playwright.dev). The project has two kinds of tests that use the same Page Object Model:

- **Playwright Test specs** in `tests/`, run on Chromium, Firefox and WebKit
- **BDD scenarios** in `features/`, written in Gherkin and run with [Cucumber.js](https://github.com/cucumber/cucumber-js)

## What is covered

| Area | Playwright spec | Cucumber feature |
| --- | --- | --- |
| Login (valid, invalid and locked-out users) | `tests/login.spec.ts` | `features/login.feature` |
| Cart and product prices | `tests/cartProductPrice.spec.ts` | `features/cart.feature` |
| Checkout and placing an order | `tests/checkoutOrder.spec.ts` | `features/checkout.feature` |
| Product details page | `tests/productDetails.spec.ts` | |

## Project structure

```
├── features/            Cucumber feature files
│   ├── steps/           Step definitions
│   └── support/world.ts Cucumber World, browser setup and teardown
├── fixtures/test.ts     Playwright fixtures (page objects, logged-in page)
├── pages/               Page Object Model classes
├── specs/               Test plans (Markdown)
├── test-data/           Users, products, customers, routes, messages, env loader
├── tests/               Playwright Test specs
├── cucumber.cjs         Cucumber configuration
└── playwright.config.ts Playwright configuration
```

## Requirements

- Node.js 22 or later. The project loads `.env` with `process.loadEnvFile`, which needs Node 22.
- npm

## Setup

```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env` and fill in the values:

```env
BASE_URL=https://www.saucedemo.com
STD_USER=standard_user
STD_PASSWORD=secret_sauce
LOCKED_USER=locked_out_user
```

These are the public demo logins shown on the Sauce Demo login page. Values already set in the environment, such as CI secrets, take priority over `.env`. Tests fail at startup if a required variable is missing.

## Running the tests

### Playwright Test

```bash
npx playwright test                       # all specs, all browsers
npx playwright test --project=chromium    # one browser
npx playwright test tests/login.spec.ts   # one file
npx playwright test --ui                  # interactive UI mode
npx playwright show-report                # open the HTML report
```

Screenshots are taken when a test fails. Traces are recorded on the first retry; retries only happen on CI.

### Cucumber (BDD)

```bash
npm run test:bdd             # all feature files
npm run test:bdd:checkout    # only scenarios tagged @checkout
```

Cucumber scenarios run in headed Chromium. The HTML report is written to `cucumber-report.html`.

## Writing tests

Import `test` and `expect` from `fixtures/test.ts` instead of `@playwright/test`. The fixtures give you ready-made page objects and a page that is already logged in:

```ts
import { test, expect } from '../fixtures/test';
import { routes } from '../test-data';

test('opens the cart', async ({ loggedInPage, homePage, page }) => {
    // loggedInPage is logged in as the standard user, on the products page
    // ...
});
```

Keep selectors and page actions in the classes under `pages/`, and test data in `test-data/`.

## Continuous integration

`.github/workflows/playwright.yml` runs the Playwright specs on every push and pull request to `main`. It uploads the HTML report as the `playwright-report` artifact, kept for 30 days.

## AI test agents

`.github/agents/` holds planner, generator and healer agent definitions for Playwright test generation, and `.vscode/mcp.json` configures the Playwright MCP server for VS Code.
