import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { URLs } from '../constants/URLs';

export class HomePage {
  private readonly logo: Locator;
  private readonly productsLink: Locator;
  private readonly cartLink: Locator;
  private readonly loginLink: Locator;
  private readonly contactLink: Locator;
  private readonly subscriptionEmail: Locator;
  private readonly subscribeButton: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.logo = page.locator('.logo.pull-left');
    this.productsLink = page.locator('a[href="/products"]');
    this.cartLink = page.locator('a[href="/view_cart"]');
    this.loginLink = page.locator('a[href="/login"]');
    this.contactLink = page.locator('a[href="/contact_us"]');
    this.subscriptionEmail = page.locator('#susbscribe_email');
    this.subscribeButton = page.locator('#subscribe');
  }
  async navigateToHome(baseUrl: string): Promise<void> { await this.page.goto(baseUrl); }
  async verifyHomePage(): Promise<void> { await this.logo.waitFor({ state: 'visible' }); }
  async openProducts(): Promise<void> { await new UIUtils(this.logger).clickElement(this.productsLink.first(), 'Products'); }
  async openCart(): Promise<void> { await new UIUtils(this.logger).clickElement(this.cartLink.first(), 'Cart'); }
  async openLogin(): Promise<void> { await new UIUtils(this.logger).clickElement(this.loginLink, 'Login'); }
  async openContactUs(): Promise<void> { await new UIUtils(this.logger).clickElement(this.contactLink, 'Contact Us'); }
  async searchProduct(search: string): Promise<void> {
    await this.openProducts();
    const searchInput = this.page.locator('#search_product');
    await new UIUtils(this.logger).fillText(searchInput, search, 'product search');
    await new UIUtils(this.logger).clickElement(this.page.locator('#submit_search'), 'search button');
  }
}
