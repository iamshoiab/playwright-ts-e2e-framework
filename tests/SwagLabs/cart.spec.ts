import { test, expect } from '../../src/fixtures/testFixtures';
import { PRODUCTS } from '../../src/data/users';

test.describe('Cart Management @cart', () => {
  test('should toggle button text and update badge when adding/removing items', async ({
    authenticatedInventoryPage,
    inventoryHelper,
  }) => {
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.backpack);
    await inventoryHelper.expectItemActionButton(PRODUCTS.backpack, 'Remove');
    await inventoryHelper.expectCartCount(1);

    await authenticatedInventoryPage.addItemToCart(PRODUCTS.bikeLight);
    await inventoryHelper.expectCartCount(2);

    await authenticatedInventoryPage.removeItemFromCart(PRODUCTS.bikeLight);
    await inventoryHelper.expectItemActionButton(PRODUCTS.bikeLight, 'Add to cart');
    await inventoryHelper.expectCartCount(1);
  });

  test('should remove an item from the cart page', async ({
    page,
    authenticatedInventoryPage,
    inventoryHelper,
    cartPage,
    cartHelper,
  }) => {
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.backpack);
    await authenticatedInventoryPage.addItemToCart(PRODUCTS.boltTShirt);
    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL(/.*cart\.html/);
    await cartHelper.expectItemInCart(PRODUCTS.backpack);

    await cartPage.removeItem(PRODUCTS.backpack);
    await cartHelper.expectItemNotInCart(PRODUCTS.backpack);
    await inventoryHelper.expectCartCount(1);
  });
});
