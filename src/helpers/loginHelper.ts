import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class LoginHelper {
  constructor(private readonly loginPage: LoginPage) {}

  async expectErrorContains(expectedText: string): Promise<void> {
    await expect(this.loginPage.errorMessage).toBeVisible();
    await expect(this.loginPage.errorMessage).toContainText(expectedText);
  }

  async expectLoginFormVisible(): Promise<void> {
    await expect(this.loginPage.loginButton).toBeVisible();
  }
}
