import { test, expect } from '../../src/fixtures/testFixtures';
import { PRODUCTS } from '../../src/data/users';

test.describe('Product Details @inventory', () => {
  test('should open product details, add to cart, remove, and return', async ({
    page,
    authenticatedInventoryPage,
    inventoryHelper,
    productDetailPage,
    productDetailHelper,
  }) => {
    await authenticatedInventoryPage.openProductDetails(PRODUCTS.backpack);
    await expect(page).toHaveURL(/.*inventory-item\.html/);
    await productDetailHelper.expectProductName(PRODUCTS.backpack);
    await productDetailHelper.expectProductPriceVisible();

    await productDetailPage.addToCart();
    await inventoryHelper.expectCartCount(1);

    await productDetailPage.removeFromCart();
    await inventoryHelper.expectCartCount(0);

    await productDetailPage.backToProducts();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });
});
