import { test, expect } from '../../src/fixtures/TestFixtures';

test.describe('Cart API limitation', () => {
  test('@regression no cart API is exposed by the application', async ({ cartService }) => {
    expect(() => cartService.getCart()).toThrow(/Cart API is not provided/);
  });
});
