import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    super(page);
    const detailContainer = page.locator('.inventory_details_container');
    this.productName = detailContainer.locator('[data-test="inventory-item-name"]');
    this.productPrice = detailContainer.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = detailContainer.getByRole('button', { name: 'Add to cart' });
    this.removeButton = detailContainer.getByRole('button', { name: 'Remove' });
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async getProductName(): Promise<string> {
    return (await this.productName.textContent()) ?? '';
  }

  async getProductPriceText(): Promise<string> {
    return (await this.productPrice.textContent()) ?? '';
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
