import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { URLs } from '../constants/URLs';

export class CartPage {
  private readonly cartTable: Locator;
  private readonly cartRows: Locator;
  private readonly emptyMessage: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.cartTable = page.locator('#cart_items');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyMessage = page.getByText('Cart is empty!');
  }
  async navigateToCart(baseUrl: string): Promise<void> { await this.page.goto(`${baseUrl}${URLs.cart}`); }
  async verifyCart(): Promise<void> { await this.cartTable.waitFor({ state: 'visible' }); }
  async getCartItems(): Promise<string[]> {
    const names: string[] = [];
    for (let i = 0; i < await this.cartRows.count(); i += 1) {
      names.push((await this.cartRows.nth(i).locator('.cart_description h4').textContent())?.trim() ?? '');
    }
    return names;
  }
  async updateQuantity(productName: string, quantity: number): Promise<void> {
    const row = this.cartRows.filter({ hasText: productName });
    await row.locator('.cart_quantity input').fill(String(quantity));
  }
  async removeProduct(productName: string): Promise<void> {
    const row = this.cartRows.filter({ hasText: productName });
    await new UIUtils(this.logger).clickElement(row.locator('.cart_quantity_delete'), 'Remove product');
  }
  async verifyProductPrice(productName: string): Promise<string> {
    return (await this.cartRows.filter({ hasText: productName }).locator('.cart_price').textContent())?.trim() ?? '';
  }
  async proceedToCheckout(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.page.getByText('Proceed To Checkout'), 'Proceed to Checkout');
  }
  async verifyEmptyCart(): Promise<void> { await this.emptyMessage.waitFor({ state: 'visible' }); }
}
