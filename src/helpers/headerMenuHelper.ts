import { expect } from '@playwright/test';
import { HeaderMenuPage } from '../pages/HeaderMenuPage';

export class HeaderMenuHelper {
  constructor(private readonly headerMenuPage: HeaderMenuPage) {}

  async expectAboutHref(expectedUrl: string): Promise<void> {
    await expect(this.headerMenuPage.aboutLink).toHaveAttribute('href', expectedUrl);
  }

  async expectMenuOpen(): Promise<void> {
    await expect(this.headerMenuPage.aboutLink).toBeVisible();
  }

  async expectMenuClosed(): Promise<void> {
    await expect(this.headerMenuPage.aboutLink).toBeHidden();
  }
}
