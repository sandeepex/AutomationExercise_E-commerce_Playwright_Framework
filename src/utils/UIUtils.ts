import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';

export class UIUtils {
  constructor(private readonly logger: FrameworkLogger) {}

  async clickElement(locator: Locator, description = 'element'): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
    this.logger.info(`Clicked ${description}`);
  }

  async fillText(locator: Locator, text: string, description = 'field'): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
    this.logger.info(`Filled ${description}`);
  }

  async getElementText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent())?.trim() ?? '';
  }

  async getAttribute(locator: Locator, name: string): Promise<string | null> {
    await locator.waitFor({ state: 'attached' });
    return locator.getAttribute(name);
  }

  async isElementVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async isElementEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }

  async isElementPresent(locator: Locator): Promise<boolean> {
    return (await locator.count()) > 0;
  }

  async clearText(locator: Locator, description = 'field'): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    this.logger.info(`Cleared ${description}`);
  }

  async selectDropdown(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.selectOption(value);
  }

  async checkCheckbox(locator: Locator): Promise<void> { await locator.check(); }
  async uncheckCheckbox(locator: Locator): Promise<void> { await locator.uncheck(); }
  async hoverElement(locator: Locator): Promise<void> { await locator.hover(); }
  async doubleClick(locator: Locator): Promise<void> { await locator.dblclick(); }
  async rightClick(locator: Locator): Promise<void> { await locator.click({ button: 'right' }); }
  async scrollToElement(locator: Locator): Promise<void> { await locator.scrollIntoViewIfNeeded(); }
  async uploadFile(locator: Locator, filePath: string): Promise<void> { await locator.setInputFiles(filePath); }
  async pressKey(page: Page, key: string): Promise<void> { await page.keyboard.press(key); }
  async handleDialog(page: Page, action: 'accept' | 'dismiss' = 'accept', promptText?: string): Promise<void> {
    page.once('dialog', async dialog => action === 'accept' ? dialog.accept(promptText) : dialog.dismiss());
  }
  async getElementCount(locator: Locator): Promise<number> { return locator.count(); }

  async timeoutSafe<T>(operation: () => Promise<T>, description: string): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      if (error instanceof Error && error.name === 'TimeoutError') {
        throw new Error(`Timeout while ${description}: ${error.message}`);
      }
      throw error;
    }
  }
}
