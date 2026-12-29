import { test, expect } from '../../src/fixtures/testFixtures';
import { CHECKOUT_INFO, PRODUCTS } from '../../src/data/users';

test.describe('Checkout Flow @checkout', () => {
  test('should complete end-to-end checkout flow', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
    cartHelper,
    checkoutPage,
    checkoutHelper,
  }) => {
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.backpack);
    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL(/.*cart\.html/);
    await cartHelper.expectItemInCart(PRODUCTS.backpack);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo(CHECKOUT_INFO);
    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await checkoutHelper.expectOrderComplete();
  });
});
