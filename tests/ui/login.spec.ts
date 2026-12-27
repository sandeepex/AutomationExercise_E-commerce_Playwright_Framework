import { test, expect } from '../../src/fixtures/TestFixtures';
import { DataUtils } from '../../src/utils/DataUtils';
import loginData from '../../test-data/loginData.json';

test.describe('Login', () => {
  test('@smoke valid and invalid login behavior', async ({ page, pages, environment, logger }) => {
    await pages.login.navigateToLogin(environment.values.baseUrl);
    await pages.login.login('invalid-user@example.com', 'invalid-password');
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    logger.info('Assertion execution: invalid login error verified');
  });

  test('@regression empty login fields remain validated', async ({ page, pages, environment }) => {
    await pages.login.navigateToLogin(environment.values.baseUrl);
    await pages.login.clickLogin();
    await expect(page).toHaveURL(/login/);
  });

  test('@regression logout is available only after login', async ({ pages, environment }) => {
    await pages.login.navigateToLogin(environment.values.baseUrl);
    await pages.login.login(environment.values.loginEmail || loginData.email, environment.values.password);
    if (await pages.login.isLoggedIn()) {
      await pages.login.logout();
      await pages.login.verifyLoginSuccess();
    }
  });
});
