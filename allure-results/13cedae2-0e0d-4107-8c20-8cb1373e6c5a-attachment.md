# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui/products.spec.ts >> Product Tests >> should add first product to cart successfully
- Location: tests/ui/products.spec.ts:5:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.inventory_list')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.inventory_list')

```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class ProductsPage {
  4  |   readonly page: Page;
  5  |   readonly inventoryList: Locator;
  6  |   readonly cartIcon: Locator;
  7  |   readonly cartBadge: Locator;
  8  |   readonly firstProductAddButton: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 |     this.inventoryList = page.locator('.inventory_list');
  13 |     this.cartIcon = page.locator('.shopping_cart_link');
  14 |     this.cartBadge = page.locator('.shopping_cart_badge');
  15 |     this.firstProductAddButton = page.locator('[data-test^="add-to-cart"]').first();
  16 |   }
  17 | 
  18 |   async verifyProductsPageLoaded() {
> 19 |     await expect(this.inventoryList).toBeVisible();
     |                                      ^ Error: expect(locator).toBeVisible() failed
  20 |   }
  21 | 
  22 |   async addFirstProductToCart() {
  23 |     await this.firstProductAddButton.click();
  24 |   }
  25 | 
  26 |   async verifyCartCount(count: string) {
  27 |     await expect(this.cartBadge).toHaveText(count);
  28 |   }
  29 | 
  30 |   async openCart() {
  31 |     await this.cartIcon.click();
  32 |   }
  33 | }
```