import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';

export class CheckoutPage {
  private readonly deliveryAddress: Locator;
  private readonly billingAddress: Locator;
  private readonly comment: Locator;
  private readonly placeOrderButton: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.comment = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');
  }
  async verifyCheckoutPage(): Promise<void> { await this.page.getByText('Address Details').waitFor({ state: 'visible' }); }
  async verifyDeliveryAddress(): Promise<void> { await this.deliveryAddress.waitFor({ state: 'visible' }); }
  async verifyBillingAddress(): Promise<void> { await this.billingAddress.waitFor({ state: 'visible' }); }
  async enterOrderComment(comment: string): Promise<void> {
    await new UIUtils(this.logger).fillText(this.comment, comment, 'order comment');
  }
  async placeOrder(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.placeOrderButton, 'Place Order');
  }
}
