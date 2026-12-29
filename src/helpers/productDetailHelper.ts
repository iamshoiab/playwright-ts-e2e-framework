import { expect } from '@playwright/test';
import { ProductDetailPage } from '../pages/ProductDetailPage';

export class ProductDetailHelper {
  constructor(private readonly productDetailPage: ProductDetailPage) {}

  async expectProductName(expectedName: string): Promise<void> {
    await expect(this.productDetailPage.productName).toHaveText(expectedName);
  }

  async expectProductPriceVisible(): Promise<void> {
    await expect(this.productDetailPage.productPrice).toBeVisible();
  }
}
