import { test } from '../../src/fixtures/testFixtures';

test.describe('Navigation Menu & Footer @navigation', () => {
  test('should open and close menu and verify About link', async ({
    authenticatedInventoryPage: _inventory,
    headerMenuPage,
    headerMenuHelper,
  }) => {
    await headerMenuPage.openMenu();
    await headerMenuHelper.expectMenuOpen();
    await headerMenuHelper.expectAboutHref('https://saucelabs.com/');
    await headerMenuPage.closeMenu();
    await headerMenuHelper.expectMenuClosed();
  });

  test('should logout via the hamburger menu', async ({
    authenticatedInventoryPage: _inventory,
    headerMenuPage,
    loginHelper,
  }) => {
    await headerMenuPage.openMenu();
    await headerMenuPage.clickLogout();
    await loginHelper.expectLoginFormVisible();
  });

  test('should display correct social links in footer', async ({
    authenticatedInventoryPage: _inventory,
    footerHelper,
  }) => {
    await footerHelper.expectSocialLinkContains('twitter', 'saucelabs');
    await footerHelper.expectSocialLinkContains('facebook', 'saucelabs');
    await footerHelper.expectSocialLinkContains('linkedin', 'sauce-labs');
  });
});
