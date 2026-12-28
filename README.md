# Playwright TypeScript E2E Framework (SauceDemo)

An interview-ready Playwright + TypeScript test automation framework targeting [SauceDemo](https://www.saucedemo.com), built with the **Page Object Model (POM)** pattern and **custom Playwright fixtures**.

## Project Structure

```text
playwright-ecc-framework/
├── src/
│   ├── data/
│   │   └── users.ts              # Test users, checkout info & product constants
│   ├── fixtures/
│   │   └── testFixtures.ts       # Custom fixtures (POM injection + authenticated session)
│   └── pages/
│       ├── BasePage.ts           # Shared navigation & URL helpers
│       ├── LoginPage.ts          # Login & error assertions
│       ├── InventoryPage.ts      # Product sorting, add/remove cart, badge count
│       ├── CartPage.ts           # Cart verification & checkout trigger
│       └── CheckoutPage.ts       # Customer info, order finish & confirmation
├── tests/
│   ├── auth/
│   │   └── login.spec.ts         # Valid, invalid & locked-out login scenarios
│   └── shop/
│       └── cart-and-checkout.spec.ts # Sorting, cart CRUD & full E2E checkout
├── playwright.config.ts          # Base URL, screenshots, video, trace, browsers
└── package.json                  # Handy npm test scripts
```

## Key Design Highlights

- **Page Object Model (`src/pages/`)**: Encapsulates locators (`data-test` attributes & accessible roles) and page actions behind clean, typed methods.
- **Custom Fixtures (`src/fixtures/testFixtures.ts`)**: Extends Playwright's `test` to inject page objects automatically and provides `authenticatedInventoryPage` so shopping specs skip repetitive login boilerplate.
- **Failure Artifacts (`playwright.config.ts`)**: Configured with `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`, and `trace: 'on-first-retry'`.
- **Tagged Specs**: Organized with `@auth` and `@shop` tags for selective execution.

## Running Tests

```bash
# Run all tests across configured browsers
npm test

# Run Chromium only
npm run test:chromium

# Run in headed mode (Chromium)
npm run test:headed

# Open interactive UI mode
npm run test:ui

# Run by tag
npx playwright test --grep @auth
npx playwright test --grep @shop

# Open HTML report
npm run report
```
