import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS } from '../../src/data/users';

test.describe('Authentication @auth', () => {
  test('should login successfully with valid credentials', async ({
    page,
    loginPage,
    inventoryHelper,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory\.html/);
    await inventoryHelper.expectProductsTitleVisible();
  });

  test('should show an error message for invalid credentials', async ({
    loginPage,
    loginHelper,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await loginHelper.expectErrorContains('Username and password do not match');
  });

  test('should show an error message for a locked out user', async ({
    loginPage,
    loginHelper,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await loginHelper.expectErrorContains('Sorry, this user has been locked out');
  });
});
