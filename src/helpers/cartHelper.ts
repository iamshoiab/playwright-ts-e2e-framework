import { expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';

export class CartHelper {
  constructor(private readonly cartPage: CartPage) {}

  async expectItemInCart(itemName: string): Promise<void> {
    const items = await this.cartPage.getCartItemNames();
    expect(items).toContain(itemName);
  }

  async expectItemNotInCart(itemName: string): Promise<void> {
    const items = await this.cartPage.getCartItemNames();
    expect(items).not.toContain(itemName);
  }
}
