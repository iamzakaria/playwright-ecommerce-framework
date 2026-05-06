import { test } from '../../fixtures/baseFixture';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('Product Tests', () => {
  test('should add first product to cart successfully', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.verifyProductsPageLoaded();
    await productsPage.addFirstProductToCart();
    await productsPage.verifyCartCount('1');
  });
});