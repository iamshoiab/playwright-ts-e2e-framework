import { expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';

export class CheckoutHelper {
  constructor(private readonly checkoutPage: CheckoutPage) {}

  async expectOrderComplete(): Promise<void> {
    await expect(this.checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  }

  async expectErrorContains(expectedText: string): Promise<void> {
    await expect(this.checkoutPage.errorMessage).toBeVisible();
    await expect(this.checkoutPage.errorMessage).toContainText(expectedText);
  }
}
