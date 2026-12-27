import { Locator, Page } from '@playwright/test';

export class WaitUtils {
  static async forVisible(locator: Locator, timeout = 10_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }
  static async forHidden(locator: Locator, timeout = 10_000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }
  static async forUrl(page: Page, urlPart: string, timeout = 10_000): Promise<void> {
    await page.waitForURL(url => url.toString().includes(urlPart), { timeout });
  }
}
