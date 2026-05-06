import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItem: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItem = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async verifyCartPageLoaded() {
    await expect(this.page).toHaveURL(/cart/);
  }

  async verifyProductAddedToCart() {
    await expect(this.cartItem).toBeVisible();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}