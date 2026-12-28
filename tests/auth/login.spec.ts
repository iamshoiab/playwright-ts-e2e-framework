import { test } from '../../src/fixtures/testFixtures';
import { USERS } from '../../src/data/users';

test.describe('Authentication @auth', () => {
  test('should login successfully with valid credentials', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('should show an error message for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await loginPage.expectErrorMessage('Username and password do not match');
  });

  test('should show an error message for a locked out user', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await loginPage.expectErrorMessage('Sorry, this user has been locked out');
  });
});
