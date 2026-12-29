import { test } from '../../src/fixtures/testFixtures';

test.describe('Inventory Sorting @inventory', () => {
  test('should sort products by name A to Z', async ({
    authenticatedInventoryPage,
    inventoryHelper,
  }) => {
    await authenticatedInventoryPage.sortBy('az');
    await inventoryHelper.expectSortedByNameAsc();
  });

  test('should sort products by name Z to A', async ({
    authenticatedInventoryPage,
    inventoryHelper,
  }) => {
    await authenticatedInventoryPage.sortBy('za');
    await inventoryHelper.expectSortedByNameDesc();
  });

  test('should sort products by price low to high', async ({
    authenticatedInventoryPage,
    inventoryHelper,
  }) => {
    await authenticatedInventoryPage.sortBy('lohi');
    await inventoryHelper.expectSortedByPriceAsc();
  });

  test('should sort products by price high to low', async ({
    authenticatedInventoryPage,
    inventoryHelper,
  }) => {
    await authenticatedInventoryPage.sortBy('hilo');
    await inventoryHelper.expectSortedByPriceDesc();
  });
});
