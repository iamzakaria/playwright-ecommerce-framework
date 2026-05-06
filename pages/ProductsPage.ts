import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly inventoryList: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly firstProductAddButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.firstProductAddButton = page.locator('[data-test^="add-to-cart"]').first();
  }

  async verifyProductsPageLoaded() {
    await expect(this.inventoryList).toBeVisible();
  }

  async addFirstProductToCart() {
    await this.firstProductAddButton.click();
  }

  async verifyCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async openCart() {
    await this.cartIcon.click();
  }
}