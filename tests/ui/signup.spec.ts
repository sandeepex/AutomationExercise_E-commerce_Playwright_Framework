import { test, expect } from '../../src/fixtures/TestFixtures';
import { DataUtils } from '../../src/utils/DataUtils';
import signupTemplate from '../../test-data/signupData.json';

test.describe('Signup', () => {
  test('@smoke register a unique user', async ({ page, pages, environment }) => {
    const email = DataUtils.uniqueEmail('signup');
    await pages.login.navigateToLogin(environment.values.baseUrl);
    await pages.login.startSignup(signupTemplate.name, email);
    await pages.signup.completeSignup({
      ...signupTemplate,
      title: 'Mr',
      email,
      password: environment.values.password,
    });
    await pages.signup.verifyRegistrationSuccess();
    await expect(page.getByText('Account Created!', { exact: true })).toBeVisible();
  });

  test('@regression existing email is rejected', async ({ page, pages, environment }) => {
    await pages.login.navigateToLogin(environment.values.baseUrl);
    await pages.login.startSignup('Existing User', 'test@example.com');
    await expect(page.getByText('Email Address already exist!')).toBeVisible();
  });
});
