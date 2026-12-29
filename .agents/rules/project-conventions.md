# Playwright E2E Framework — Project Conventions & Instincts

Project-scoped rules for `playwright-ecc-framework` (SauceDemo / SwagLabs).
Adapted from ECC's `continuous-learning-v2` instinct model for Antigravity: keep each rule atomic, domain-tagged, and updated whenever a new convention or bug lesson is learned.

---

## Architecture Rules

- **Action-only Page Objects (`src/pages/`):**
  - Keep one file per page (`LoginPage.ts`, `InventoryPage.ts`, `ProductDetailPage.ts`, `HeaderMenuPage.ts`, `FooterPage.ts`, `CartPage.ts`, `CheckoutPage.ts`).
  - Page classes contain **locators, actions, and simple text/attribute getters only** — no `expect(...)` assertions and no parsing/sorting logic.
- **1:1 Page Helpers (`src/helpers/`):**
  - Create **one helper per page** matching its Page Object (e.g., `LoginPage.ts` ↔ `loginHelper.ts`, `InventoryPage.ts` ↔ `inventoryHelper.ts`).
  - Helpers own **both logic (parsing, sorting, formatting, calculations) and assertions (`expect(...)`)** for their page.
  - **No cross-page coupling:** a helper must **not** import or call any other Page Object — only its own corresponding page.
- **Custom Fixtures (`src/fixtures/testFixtures.ts`):**
  - Inject all page objects via `base.extend<FrameworkFixtures>(...)`.
  - Use `authenticatedInventoryPage` for tests that require a logged-in session without repeating login steps.
- **Test Organization (`tests/SwagLabs/`):**
  - Keep all SauceDemo spec files in `tests/SwagLabs/` (lowercase filenames for Linux/CI compatibility).
  - Tag specs by module: `@auth`, `@inventory`, `@cart`, `@checkout`, `@navigation`.

## Environment & Security Rules

- **`.env` for local config/credentials:** Never hardcode `baseURL` or credentials in `playwright.config.ts`, `.env.example`, or `.github/workflows/playwright.yml`.
- **`.env.example` stays generic:** Keep placeholder values only (`https://example.com`, `your_username`, `your_password`) and ensure `!.env.example` stays in `.gitignore`.
- **Keep `.agents/` local:** `.agents/` stays in `.gitignore` so GitHub stays clean and displays **TypeScript**.
- **CI hygiene:** Fail fast in `playwright.config.ts` if `process.env.BASE_URL` is missing; use GitHub Secrets/Variables in `.github/workflows/playwright.yml` (or a Jenkins Secret file in future).

## Learned Instincts (Updated From This Project)

| Domain | Trigger | Action | Confidence |
|--------|---------|--------|------------|
| selectors | Selecting a product card's Add/Remove button on SauceDemo | Scope with `.getByRole('button', { name: /^(Add to cart|Remove)$/ })` because each card has multiple `<button>` elements (strict mode). | 0.9 |
| selectors | Writing CSS attribute selectors | Always double-check balanced brackets (`[data-test="..."]`) since `tsc` does not validate selector strings. | 0.9 |
| config | Configuring Playwright reporter | Use `reporter: [['html', { open: 'never' }]]` so runs exit cleanly without keeping the report server open. | 0.9 |
| verification | After editing TypeScript, POMs, fixtures, or specs | Run `npm run typecheck` (`tsc --noEmit`) and verify test discovery with `npx playwright test --list --project=chromium`. | 0.9 |
| ci | When running a single spec sequentially | Use `npx playwright test tests/SwagLabs/<file>.spec.ts --headed --project=chromium --workers=1`. | 0.85 |
| architecture | Adding a new page or refactoring assertions/logic | Create a matching 1:1 helper in `src/helpers/` containing that page's logic and assertions; keep the page class action-only and never call other pages from that helper. | 0.95 |

## How to Maintain This File

When a new convention, user correction, or bug root cause comes up:
1. Add or update one row in **Learned Instincts** (atomic trigger → action + confidence).
2. Keep rules short and project-specific — never dump raw logs or diary notes.
