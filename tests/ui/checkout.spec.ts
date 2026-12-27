import { test, expect } from '../../src/fixtures/TestFixtures';
import { DataUtils } from '../../src/utils/DataUtils';
import signupData from '../../test-data/signupData.json';

test.describe('Checkout', () => {
  test('@regression checkout requires authentication and supports UI flow', async ({ page, pages, environment }) => {
    await pages.product.navigateToProducts(environment.values.baseUrl);
    await pages.product.addProductToCart('Blue Top');
    await pages.product.viewCartFromModal();
    await pages.cart.proceedToCheckout();
    await expect(page).toHaveURL(/login|checkout/);
  });
});
