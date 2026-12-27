import { test, expect } from '../../src/fixtures/TestFixtures';
import { APIUtils } from '../../src/utils/APIUtils';

test.describe('Product API', () => {
  test('@smoke get all products', async ({ productService }) => {
    const result = await productService.getAllProducts();
    await APIUtils.validateStatusCode(result.response, 200);
    APIUtils.validateJSONSchema(result.body, ['responseCode', 'products']);
    expect(result.body.products.length).toBeGreaterThan(0);
  });

  test('@smoke get all brands', async ({ productService }) => {
    const result = await productService.getAllBrands();
    await APIUtils.validateStatusCode(result.response, 200);
    APIUtils.validateJSONSchema(result.body, ['responseCode', 'brands']);
  });

  test('@smoke search product', async ({ productService }) => {
    const result = await productService.searchProduct('top');
    await APIUtils.validateStatusCode(result.response, 200);
    expect(result.body.products.length).toBeGreaterThan(0);
  });

  test('@regression search product requires parameter', async ({ productService }) => {
    const result = await productService.searchProduct();
    await APIUtils.validateStatusCode(result.response, 200);
    expect(result.body.responseCode).toBe(400);
  });
});
