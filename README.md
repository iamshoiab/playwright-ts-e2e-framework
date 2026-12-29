# Playwright TypeScript E2E Framework (SauceDemo)

An interview-ready Playwright + TypeScript test automation framework targeting [SauceDemo](https://www.saucedemo.com), built with **action-only Page Objects**, pure **helper logic**, **custom Playwright fixtures**, and **environment-driven configuration**.

## Project Structure

```text
playwright-ts-e2e-framework/
├── .github/workflows/
│   └── playwright.yml            # CI workflow (typecheck + Playwright tests + HTML report)
├── src/
│   ├── data/
│   │   └── users.ts              # Test users, checkout info & product constants
│   ├── fixtures/
│   │   └── testFixtures.ts       # Custom fixtures (POM injection + authenticated session)
│   ├── helpers/
│   │   └── inventoryHelper.ts    # Pure logic helpers (price parsing & sorting)
│   └── pages/                    # Action-only Page Objects (no assertions or parsing)
│       ├── BasePage.ts           # Shared navigation & URL helpers
│       ├── LoginPage.ts          # Login actions & error text getter
│       ├── InventoryPage.ts      # Sorting, add/remove cart, product detail triggers
│       ├── ProductDetailPage.ts  # Product detail actions & getters
│       ├── HeaderMenuPage.ts     # Hamburger menu, logout, reset app state, About link
│       ├── FooterPage.ts         # Social link getters
│       ├── CartPage.ts           # Cart item actions & checkout trigger
│       └── CheckoutPage.ts       # Customer info, order finish & confirmation getters
├── tests/
│   └── SwagLabs/
│       ├── login.spec.ts         # @auth — valid, invalid & locked-out login
│       ├── sorting.spec.ts       # @inventory — A-Z, Z-A, price low-high & high-low
│       ├── product-details.spec.ts # @inventory — detail view, add/remove, back nav
│       ├── cart.spec.ts          # @cart — button toggle, badge count & cart removal
│       ├── checkout.spec.ts      # @checkout — end-to-end checkout flow
│       └── menu-and-footer.spec.ts # @navigation — menu, logout & footer social links
├── .env.example                  # Placeholder env template (copy to .env locally)
├── playwright.config.ts          # dotenv config, validated BASE_URL, artifacts, browsers
├── tsconfig.json                 # Strict TypeScript settings
└── package.json                  # npm scripts
```

## Key Design Highlights

- **Action-Only Page Objects (`src/pages/`)**: Encapsulate locators and user actions with zero assertions or parsing logic inside page classes.
- **Pure Helpers (`src/helpers/`)**: Keep price parsing and sorting logic reusable and easy to unit test.
- **Custom Fixtures (`src/fixtures/testFixtures.ts`)**: Automatically inject all 7 page objects plus `authenticatedInventoryPage` so feature specs skip repetitive login boilerplate.
- **Environment Config (`.env`)**: Loads `BASE_URL` via `dotenv` with fail-fast validation in `playwright.config.ts`. Real `.env` values are gitignored; `.env.example` provides safe placeholders.
- **Failure Artifacts**: Configured with `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`, `trace: 'on-first-retry'`, and `reporter: [['html', { open: 'never' }]]`.

## Setup

1. Install dependencies:
   ```bash
   npm install
   npx playwright install
   ```
2. Create your local `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Set:
   ```env
   BASE_URL=https://www.saucedemo.com
   SAUCE_USERNAME=standard_user
   SAUCE_PASSWORD=secret_sauce
   ```

## Running Tests

```bash
# Type check TypeScript
npm run typecheck

# Run all tests across configured browsers
npm test

# Run Chromium only
npm run test:chromium

# Run in headed mode (Chromium)
npm run test:headed

# Run a single spec sequentially (1 worker)
npx playwright test tests/SwagLabs/login.spec.ts --headed --project=chromium --workers=1

# Open interactive UI mode
npm run test:ui

# Run by module tag
npx playwright test --grep @auth
npx playwright test --grep @inventory
npx playwright test --grep @cart
npx playwright test --grep @checkout
npx playwright test --grep @navigation

# Open HTML report
npm run report
```
