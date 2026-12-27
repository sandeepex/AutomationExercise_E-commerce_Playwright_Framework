import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { URLs } from '../constants/URLs';

export class ContactUsPage {
  private readonly name: Locator;
  private readonly email: Locator;
  private readonly subject: Locator;
  private readonly message: Locator;
  private readonly upload: Locator;
  private readonly submitButton: Locator;
  private readonly success: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.name = page.locator('[data-qa="name"]');
    this.email = page.locator('[data-qa="email"]');
    this.subject = page.locator('[data-qa="subject"]');
    this.message = page.locator('[data-qa="message"]');
    this.upload = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.success = page.locator('.status.alert-success');
  }
  async navigateToContact(baseUrl: string): Promise<void> { await this.page.goto(`${baseUrl}${URLs.contactUs}`); }
  async submitForm(name: string, email: string, subject: string, message: string): Promise<void> {
    const ui = new UIUtils(this.logger);
    await ui.fillText(this.name, name, 'contact name');
    await ui.fillText(this.email, email, 'contact email');
    await ui.fillText(this.subject, subject, 'contact subject');
    await ui.fillText(this.message, message, 'contact message');
  }
  async submit(): Promise<void> {
    await new UIUtils(this.logger).handleDialog(this.page, 'accept');
    await new UIUtils(this.logger).clickElement(this.submitButton, 'Contact submit');
  }
  async verifySuccess(): Promise<void> { await this.success.waitFor({ state: 'visible' }); }
  async getSuccessMessage(): Promise<string> { return new UIUtils(this.logger).getElementText(this.success); }
}
