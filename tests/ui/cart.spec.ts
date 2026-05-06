import { test } from '../../fixtures/baseFixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Cart Tests', () => {
  test('should verify product is added to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addFirstProductToCart();
    await productsPage.openCart();

    await cartPage.verifyCartPageLoaded();
    await cartPage.verifyProductAddedToCart();
  });
});