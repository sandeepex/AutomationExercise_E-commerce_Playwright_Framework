import { test, expect } from '../../src/fixtures/TestFixtures';
import productData from '../../test-data/productData.json';

test.describe('Products', () => {
  test('@smoke view products and search', async ({ page, pages, environment }) => {
    await pages.product.navigateToProducts(environment.values.baseUrl);
    await expect(page.getByText('All Products')).toBeVisible();
    await pages.product.searchProduct(productData.searchTerm);
    await expect(page.getByText(/Searched Products/i)).toBeVisible();
  });

  test('@smoke open product details', async ({ page, pages, environment }) => {
    await pages.product.navigateToProducts(environment.values.baseUrl);
    await pages.product.openProductDetails(productData.productName);
    await pages.productDetails.verifyProductDetails();
  });

  test('@regression add product to cart', async ({ page, pages, environment }) => {
    await pages.product.navigateToProducts(environment.values.baseUrl);
    await pages.product.addProductToCart(productData.productName);
    await pages.product.viewCartFromModal();
    await pages.cart.verifyCart();
  });
});
