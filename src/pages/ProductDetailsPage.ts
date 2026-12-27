import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';

export class ProductDetailsPage {
  private readonly information: Locator;
  private readonly quantity: Locator;
  private readonly addToCart: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.information = page.locator('.product-information');
    this.quantity = page.locator('#quantity');
    this.addToCart = page.locator('.cart');
  }
  async verifyProductDetails(): Promise<void> { await this.information.waitFor({ state: 'visible' }); }
  async setQuantity(quantity: number): Promise<void> { await new UIUtils(this.logger).fillText(this.quantity, String(quantity), 'quantity'); }
  async addToCartWithQuantity(quantity = 1): Promise<void> {
    await this.setQuantity(quantity);
    await new UIUtils(this.logger).clickElement(this.addToCart, 'Add to cart');
  }
  async getProductName(): Promise<string> { return new UIUtils(this.logger).getElementText(this.information.locator('h2')); }
  async getProductPrice(): Promise<string> { return new UIUtils(this.logger).getElementText(this.information.locator('span span')); }
}
