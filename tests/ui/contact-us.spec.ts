import { test, expect } from '../../src/fixtures/TestFixtures';
import { DataUtils } from '../../src/utils/DataUtils';

test.describe('Contact Us', () => {
  test('@smoke submit contact form', async ({ page, pages, environment }) => {
    await pages.contact.navigateToContact(environment.values.baseUrl);
    await pages.contact.submitForm('QA Automation', DataUtils.uniqueEmail('contact'), 'Practice feedback', 'Automated testing message');
    await pages.contact.submit();
    await pages.contact.verifySuccess();
  });

  test('@regression required fields remain visible', async ({ page, pages, environment }) => {
    await pages.contact.navigateToContact(environment.values.baseUrl);
    await expect(page.locator('[data-qa="submit-button"]')).toBeVisible();
  });
});
