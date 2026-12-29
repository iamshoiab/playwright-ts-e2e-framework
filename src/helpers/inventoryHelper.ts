import { expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';

export function parsePrices(priceTexts: string[]): number[] {
  return priceTexts.map((price) => {
    const cleaned = price.replace(/[$,]/g, '').trim();
    const value = Number(cleaned);
    if (!cleaned || !Number.isFinite(value)) {
      throw new Error(`Invalid price text: "${price}"`);
    }
    return value;
  });
}

export function sortStringsAsc(values: string[]): string[] {
  return [...values].sort((a, b) => a.localeCompare(b, 'en-US'));
}

export function sortStringsDesc(values: string[]): string[] {
  return [...values].sort((a, b) => b.localeCompare(a, 'en-US'));
}

export function sortNumbersAsc(values: number[]): number[] {
  return [...values].sort((a, b) => a - b);
}

export function sortNumbersDesc(values: number[]): number[] {
  return [...values].sort((a, b) => b - a);
}

export class InventoryHelper {
  constructor(private readonly inventoryPage: InventoryPage) {}

  async expectProductsTitleVisible(): Promise<void> {
    await expect(this.inventoryPage.title).toHaveText('Products');
  }

  async expectCartCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.inventoryPage.cartBadge).toBeHidden();
      return;
    }
    await expect(this.inventoryPage.cartBadge).toHaveText(String(expectedCount));
  }

  async expectItemActionButton(itemName: string, expectedLabel: 'Add to cart' | 'Remove'): Promise<void> {
    const actual = await this.inventoryPage.getItemActionButtonText(itemName);
    expect(actual.trim()).toBe(expectedLabel);
  }

  async expectSortedByNameAsc(): Promise<void> {
    const names = await this.inventoryPage.getItemNames();
    expect(names.length).toBeGreaterThan(1);
    expect(names).toEqual(sortStringsAsc(names));
  }

  async expectSortedByNameDesc(): Promise<void> {
    const names = await this.inventoryPage.getItemNames();
    expect(names.length).toBeGreaterThan(1);
    expect(names).toEqual(sortStringsDesc(names));
  }

  async expectSortedByPriceAsc(): Promise<void> {
    const prices = parsePrices(await this.inventoryPage.getItemPriceTexts());
    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual(sortNumbersAsc(prices));
  }

  async expectSortedByPriceDesc(): Promise<void> {
    const prices = parsePrices(await this.inventoryPage.getItemPriceTexts());
    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual(sortNumbersDesc(prices));
  }
}
