import { Locator, Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { UIUtils } from '../utils/UIUtils';
import { SignupData } from '../types/TestDataTypes';

export class SignupPage {
  private readonly titleMr: Locator;
  private readonly name: Locator;
  private readonly password: Locator;
  private readonly birthDay: Locator;
  private readonly birthMonth: Locator;
  private readonly birthYear: Locator;
  private readonly newsletter: Locator;
  private readonly offers: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly company: Locator;
  private readonly address1: Locator;
  private readonly address2: Locator;
  private readonly country: Locator;
  private readonly state: Locator;
  private readonly city: Locator;
  private readonly zipcode: Locator;
  private readonly mobile: Locator;
  private readonly createAccount: Locator;
  private readonly accountCreated: Locator;

  constructor(private readonly page: Page, private readonly logger: FrameworkLogger) {
    this.titleMr = page.locator('#id_gender1');
    this.name = page.locator('[data-qa="name"]');
    this.password = page.locator('[data-qa="password"]');
    this.birthDay = page.locator('[data-qa="days"]');
    this.birthMonth = page.locator('[data-qa="months"]');
    this.birthYear = page.locator('[data-qa="years"]');
    this.newsletter = page.locator('#newsletter');
    this.offers = page.locator('#optin');
    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.company = page.locator('[data-qa="company"]');
    this.address1 = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');
    this.country = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobile = page.locator('[data-qa="mobile_number"]');
    this.createAccount = page.locator('[data-qa="create-account"]');
    this.accountCreated = page.locator('[data-qa="account-created"]');
  }
  async completeSignup(data: SignupData): Promise<void> {
    const ui = new UIUtils(this.logger);
    if (data.title === 'Mr') await ui.checkCheckbox(this.titleMr); else await ui.checkCheckbox(this.page.locator('#id_gender2'));
    await ui.fillText(this.password, data.password, 'signup password');
    await ui.selectDropdown(this.birthDay, data.birthDay);
    await ui.selectDropdown(this.birthMonth, data.birthMonth);
    await ui.selectDropdown(this.birthYear, data.birthYear);
    await ui.checkCheckbox(this.newsletter);
    await ui.checkCheckbox(this.offers);
    await ui.fillText(this.firstName, data.firstName, 'first name');
    await ui.fillText(this.lastName, data.lastName, 'last name');
    await ui.fillText(this.company, data.company, 'company');
    await ui.fillText(this.address1, data.address1, 'address');
    await ui.fillText(this.address2, data.address2, 'address 2');
    await ui.selectDropdown(this.country, data.country);
    await ui.fillText(this.state, data.state, 'state');
    await ui.fillText(this.city, data.city, 'city');
    await ui.fillText(this.zipcode, data.zipcode, 'zipcode');
    await ui.fillText(this.mobile, data.mobile, 'mobile');
    await ui.clickElement(this.createAccount, 'Create Account');
  }
  async verifyRegistrationSuccess(): Promise<void> { await this.accountCreated.waitFor({ state: 'visible' }); }
  async continueAfterRegistration(): Promise<void> {
    await new UIUtils(this.logger).clickElement(this.page.locator('[data-qa="continue-button"]'), 'Continue');
  }
}
