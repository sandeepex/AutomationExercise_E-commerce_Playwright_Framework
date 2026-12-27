import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';

export class OrderConfirmationPage {
  private readonly confirmationTitle: Locator;
  private readonly confirmationText: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.confirmationTitle = page.locator('[data-qa="order-placed"]');
    this.confirmationText = page.locator('.col-sm-9 p');
  }
  async verifyOrderConfirmation(): Promise<void> {
    await this.confirmationTitle.waitFor({ state: 'visible', timeout: 30_000 });
  }
  async captureOrderDetails(): Promise<string> {
    return new UIUtils(this.logger).getElementText(this.confirmationText);
  }
}
