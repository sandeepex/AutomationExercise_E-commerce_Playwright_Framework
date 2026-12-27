import { Page } from '@playwright/test';
import { FrameworkLogger } from '../logger/Logger';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage';
import { SignupPage } from '../pages/SignupPage';
import { ContactUsPage } from '../pages/ContactUsPage';

export interface PageObjects {
  login: LoginPage;
  home: HomePage;
  product: ProductPage;
  productDetails: ProductDetailsPage;
  cart: CartPage;
  checkout: CheckoutPage;
  payment: PaymentPage;
  order: OrderConfirmationPage;
  signup: SignupPage;
  contact: ContactUsPage;
}

export class PageObjectFactory {
  static create(page: Page, logger: FrameworkLogger): PageObjects {
    return {
      login: new LoginPage(page, logger),
      home: new HomePage(page, logger),
      product: new ProductPage(page, logger),
      productDetails: new ProductDetailsPage(page, logger),
      cart: new CartPage(page, logger),
      checkout: new CheckoutPage(page, logger),
      payment: new PaymentPage(page, logger),
      order: new OrderConfirmationPage(page, logger),
      signup: new SignupPage(page, logger),
      contact: new ContactUsPage(page, logger),
    };
  }
}
