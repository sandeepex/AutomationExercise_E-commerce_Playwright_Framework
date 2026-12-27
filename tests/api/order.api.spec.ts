import { test, expect } from '../../src/fixtures/TestFixtures';

test.describe('Order API limitation', () => {
  test('@regression no order or payment API is exposed by the application', async ({ orderService }) => {
    expect(() => orderService.placeOrder()).toThrow(/Order\/payment API is not provided/);
  });
});
