import { test, expect } from '../../src/fixtures/testFixtures';
import { CHECKOUT_INFO, PRODUCTS } from '../../src/data/users';

test.describe('Shopping Cart & Checkout @shop', () => {
  test('should sort products by price low to high', async ({ authenticatedInventoryPage }) => {
    await authenticatedInventoryPage.sortBy('lohi');
    const prices = await authenticatedInventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('should add and remove items from the cart', async ({ authenticatedInventoryPage }) => {
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.backpack);
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.bikeLight);
    await authenticatedInventoryPage.expectCartCount(2);

    await authenticatedInventoryPage.removeItemFromCart(PRODUCTS.bikeLight);
    await authenticatedInventoryPage.expectCartCount(1);
  });

  test('should complete end-to-end checkout flow', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.backpack);
    await authenticatedInventoryPage.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItemInCart(PRODUCTS.backpack);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo(CHECKOUT_INFO);
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });
});
