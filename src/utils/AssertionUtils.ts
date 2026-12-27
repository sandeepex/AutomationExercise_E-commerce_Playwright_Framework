import { expect, Locator } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';

export class AssertionUtils {
  constructor(private readonly logger: FrameworkLogger) {}

  async text(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text);
    this.logger.info(`Assertion passed: text contains "${text}"`);
  }
  async visible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    this.logger.info('Assertion passed: element is visible');
  }
  async url(page: { url(): string }, expectedPart: string): Promise<void> {
    expect(page.url()).toContain(expectedPart);
    this.logger.info(`Assertion passed: URL contains "${expectedPart}"`);
  }
}
