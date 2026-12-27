import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { CheckoutData } from '../types/TestDataTypes';

export class PaymentPage {
  private readonly cardName: Locator;
  private readonly cardNumber: Locator;
  private readonly cvc: Locator;
  private readonly expiryMonth: Locator;
  private readonly expiryYear: Locator;
  private readonly payButton: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.cardName = page.locator('[data-qa="name-on-card"]');
    this.cardNumber = page.locator('[data-qa="card-number"]');
    this.cvc = page.locator('[data-qa="cvc"]');
    this.expiryMonth = page.locator('[data-qa="expiry-month"]');
    this.expiryYear = page.locator('[data-qa="expiry-year"]');
    this.payButton = page.locator('[data-qa="pay-button"]');
  }
  async enterCardDetails(data: CheckoutData): Promise<void> {
    const ui = new UIUtils(this.logger);
    await ui.fillText(this.cardName, data.cardName, 'card name');
    await ui.fillText(this.cardNumber, data.cardNumber, 'fictional card number');
    await ui.fillText(this.cvc, data.cvc, 'fictional CVC');
    await ui.fillText(this.expiryMonth, data.expiryMonth, 'expiry month');
    await ui.fillText(this.expiryYear, data.expiryYear, 'expiry year');
  }
  async submitPayment(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.payButton, 'Pay and Confirm Order');
  }
  async verifyPaymentStatus(): Promise<void> {
    await this.page.getByText(/Order Placed!/i).waitFor({ state: 'visible', timeout: 30_000 });
  }
}
