import { Page, Locator } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { URLs } from '../constants/URLs';
import { Messages } from '../constants/Messages';

export class LoginPage {
  private readonly loginEmail: Locator;
  private readonly loginPassword: Locator;
  private readonly loginButton: Locator;
  private readonly logoutLink: Locator;
  private readonly loginError: Locator;
  private readonly signupName: Locator;
  private readonly signupEmail: Locator;
  private readonly signupButton: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.loginEmail = page.locator('[data-qa="login-email"]');
    this.loginPassword = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.loginError = page.locator('.login-form p');
    this.signupName = page.locator('[data-qa="signup-name"]');
    this.signupEmail = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
  }

  async navigateToLogin(baseUrl: string): Promise<void> {
    await this.page.goto(`${baseUrl}${URLs.login}`);
    this.logger.info('Navigated to Login page');
  }
  async enterEmail(email: string): Promise<void> {
    await new UIUtils(this.logger).fillText(this.loginEmail, email, 'login email');
  }
  async enterPassword(password: string): Promise<void> {
    await new UIUtils(this.logger).fillText(this.loginPassword, password, 'login password');
  }
  async clickLogin(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.loginButton, 'login button');
  }
  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }
  async verifyLoginSuccess(): Promise<void> {
    await this.logoutLink.waitFor({ state: 'visible' });
  }
  async verifyLoginError(): Promise<void> {
    await this.loginError.waitFor({ state: 'visible' });
  }
  async getLoginError(): Promise<string> {
    return (await this.loginError.textContent())?.trim() ?? '';
  }
  async logout(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.logoutLink, 'logout');
  }
  async isLoggedIn(): Promise<boolean> { return this.logoutLink.isVisible(); }
  async startSignup(name: string, email: string): Promise<void> {
    await new UIUtils(this.logger).fillText(this.signupName, name, 'signup name');
    await new UIUtils(this.logger).fillText(this.signupEmail, email, 'signup email');
    await new UIUtils(this.logger).clickElement(this.signupButton, 'signup button');
  }
}
