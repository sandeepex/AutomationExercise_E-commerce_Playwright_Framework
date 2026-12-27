import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { URLs } from '../constants/URLs';

export class ProductPage {
  private readonly productCards: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
  }
  async navigateToProducts(baseUrl: string): Promise<void> { await this.page.goto(`${baseUrl}${URLs.products}`); }
  async getAllProducts(): Promise<Locator[]> {
    const count = await this.productCards.count();
    return Array.from({ length: count }, (_, index) => this.productCards.nth(index));
  }
  async searchProduct(search: string): Promise<void> {
    await new UIUtils(this.logger).fillText(this.searchInput, search, 'product search');
    await new UIUtils(this.logger).clickElement(this.searchButton, 'search button');
  }
  async selectProduct(productName: string): Promise<void> {
    const card = this.productCards.filter({ hasText: productName }).first();
    await card.waitFor({ state: 'visible' });
  }
  async addProductToCart(productName: string): Promise<void> {
    const card = this.productCards.filter({ hasText: productName }).first();
    await card.hover();
    await card.locator('.product-overlay .add-to-cart').click();
    await this.page.locator('.modal-content').waitFor({ state: 'visible' });
  }
  async openProductDetails(productName: string): Promise<void> {
    const card = this.productCards.filter({ hasText: productName }).first();
    await new UIUtils(this.logger).clickElement(card.getByText('View Product'), 'View Product');
    await this.page.waitForURL(/\/product_details\//);
  }
  async verifyProductDetails(productName: string): Promise<void> {
    await this.page.locator('.product-information').waitFor({ state: 'visible' });
  }
  async continueShopping(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.page.getByRole('button', { name: 'Continue Shopping' }), 'Continue Shopping');
  }
  async viewCartFromModal(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.page.locator('.modal-content a[href="/view_cart"]'), 'View Cart');
  }
}
