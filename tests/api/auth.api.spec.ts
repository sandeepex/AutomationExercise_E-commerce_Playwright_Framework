import { test, expect } from '../../src/fixtures/TestFixtures';
import { APIUtils } from '../../src/utils/APIUtils';
import { DataUtils } from '../../src/utils/DataUtils';

test.describe('Authentication API', () => {
  test('@smoke verify login rejects invalid credentials', async ({ authService }) => {
    const result = await authService.verifyLogin({ email: 'missing@example.com', password: 'invalid' });
    await APIUtils.validateStatusCode(result.response, 200);
    expect(result.body.responseCode).toBe(404);
    expect(result.body.message).toContain('User not found');
  });

  test('@smoke verify login rejects missing email', async ({ authService }) => {
    const result = await authService.verifyLogin({ email: '', password: '12345' });
    await APIUtils.validateStatusCode(result.response, 200);
    expect(result.body.responseCode).toBe(400);
  });

  test('@regression create and delete a unique account', async ({ authService }) => {
    const email = DataUtils.uniqueEmail('api');
    const password = 'Test@12457';
    const account = {
      name: 'API User', email, password, title: 'Mr' as const,
      birth_date: '10', birth_month: '5', birth_year: '1995',
      firstname: 'API', lastname: 'User', company: 'QA Practice',
      address1: '10 Test Street', address2: 'Suite 1', country: 'United States',
      zipcode: '73301', state: 'Texas', city: 'Austin', mobile_number: '5551234567',
    };
    const created = await authService.createAccount(account);
    await APIUtils.validateStatusCode(created.response, 200);
    expect(created.body.responseCode).toBe(201);
    expect(created.body.message).toContain('User created');

    const deleted = await authService.deleteAccount(email, password);
    await APIUtils.validateStatusCode(deleted.response, 200);
  });
});
