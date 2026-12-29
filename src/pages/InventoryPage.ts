import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  readonly title: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  private getItemCard(itemName: string): Locator {
    return this.inventoryItems.filter({ hasText: itemName });
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.getItemCard(itemName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItemFromCart(itemName: string): Promise<void> {
    await this.getItemCard(itemName).getByRole('button', { name: 'Remove' }).click();
  }

  async openProductDetails(itemName: string): Promise<void> {
    await this.getItemCard(itemName).locator('[data-test="inventory-item-name"]').click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getItemNames(): Promise<string[]> {
    return this.inventoryItems.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async getItemPriceTexts(): Promise<string[]> {
    return this.inventoryItems.locator('[data-test="inventory-item-price"]').allTextContents();
  }

  async getItemActionButtonText(itemName: string): Promise<string> {
    return (
      (await this.getItemCard(itemName)
        .getByRole('button', { name: /^(Add to cart|Remove)$/ })
        .textContent()) ?? ''
    );
  }

  async getCartCountText(): Promise<string> {
    if (!(await this.cartBadge.isVisible())) {
      return '0';
    }
    return (await this.cartBadge.textContent()) ?? '0';
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
