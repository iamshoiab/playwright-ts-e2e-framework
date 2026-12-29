import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { HeaderMenuPage } from '../pages/HeaderMenuPage';
import { FooterPage } from '../pages/FooterPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginHelper } from '../helpers/loginHelper';
import { InventoryHelper } from '../helpers/inventoryHelper';
import { ProductDetailHelper } from '../helpers/productDetailHelper';
import { HeaderMenuHelper } from '../helpers/headerMenuHelper';
import { FooterHelper } from '../helpers/footerHelper';
import { CartHelper } from '../helpers/cartHelper';
import { CheckoutHelper } from '../helpers/checkoutHelper';
import { USERS } from '../data/users';

type FrameworkFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailPage: ProductDetailPage;
  headerMenuPage: HeaderMenuPage;
  footerPage: FooterPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loginHelper: LoginHelper;
  inventoryHelper: InventoryHelper;
  productDetailHelper: ProductDetailHelper;
  headerMenuHelper: HeaderMenuHelper;
  footerHelper: FooterHelper;
  cartHelper: CartHelper;
  checkoutHelper: CheckoutHelper;
  authenticatedInventoryPage: InventoryPage;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },
  headerMenuPage: async ({ page }, use) => {
    await use(new HeaderMenuPage(page));
  },
  footerPage: async ({ page }, use) => {
    await use(new FooterPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  loginHelper: async ({ loginPage }, use) => {
    await use(new LoginHelper(loginPage));
  },
  inventoryHelper: async ({ inventoryPage }, use) => {
    await use(new InventoryHelper(inventoryPage));
  },
  productDetailHelper: async ({ productDetailPage }, use) => {
    await use(new ProductDetailHelper(productDetailPage));
  },
  headerMenuHelper: async ({ headerMenuPage }, use) => {
    await use(new HeaderMenuHelper(headerMenuPage));
  },
  footerHelper: async ({ footerPage }, use) => {
    await use(new FooterHelper(footerPage));
  },
  cartHelper: async ({ cartPage }, use) => {
    await use(new CartHelper(cartPage));
  },
  checkoutHelper: async ({ checkoutPage }, use) => {
    await use(new CheckoutHelper(checkoutPage));
  },

  authenticatedInventoryPage: async ({ page, loginPage, inventoryPage }, use) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await page.waitForURL(/.*inventory\.html/);
    await use(inventoryPage);
  },
});

export { expect };
