import { test, expect } from '../../src/fixtures/TestFixtures';
import productData from '../../test-data/productData.json';

test.describe('Cart', () => {
  test('@smoke cart supports add and remove workflow', async ({ page, pages, environment }) => {
    await pages.product.navigateToProducts(environment.values.baseUrl);
    await pages.product.addProductToCart(productData.productName);
    await pages.product.viewCartFromModal();
    await pages.cart.verifyCart();
    const items = await pages.cart.getCartItems();
    expect(items.some(item => item.includes(productData.productName))).toBeTruthy();
    await pages.cart.removeProduct(productData.productName);
  });

  test('@regression empty cart validation', async ({ pages, environment }) => {
    await pages.cart.navigateToCart(environment.values.baseUrl);
    await pages.cart.verifyEmptyCart();
  });
});
