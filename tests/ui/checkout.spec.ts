import { test } from '../../fixtures/baseFixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import testData from '../../fixtures/testData.json';

test.describe('Checkout Tests', () => {
  test('should complete checkout successfully', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productsPage.addFirstProductToCart();
    await productsPage.openCart();

    await cartPage.verifyProductAddedToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );

    await checkoutPage.completeOrder();
    await checkoutPage.verifyOrderSuccess();
  });
});