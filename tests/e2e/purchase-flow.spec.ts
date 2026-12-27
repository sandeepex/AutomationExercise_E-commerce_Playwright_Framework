import { test, expect } from '../../src/fixtures/TestFixtures';
import { DataUtils } from '../../src/utils/DataUtils';
import signupTemplate from '../../test-data/signupData.json';
import checkoutData from '../../test-data/checkoutData.json';

test('E2E complete purchase workflow', async ({ pages, environment, page }) => {
  test.setTimeout(120_000);
  const email = DataUtils.uniqueEmail('purchase');

  await pages.login.navigateToLogin(environment.values.baseUrl);
  await pages.login.startSignup(signupTemplate.name, email);
  await pages.signup.completeSignup({
    ...signupTemplate,
    title: 'Mr',
    email,
    password: environment.values.password,
  });
  await pages.signup.verifyRegistrationSuccess();
  await pages.signup.continueAfterRegistration();

  await pages.product.navigateToProducts(environment.values.baseUrl);
  await pages.product.searchProduct('top');
  await pages.product.addProductToCart('Blue Top');
  await pages.product.viewCartFromModal();
  await pages.cart.verifyCart();
  await pages.cart.proceedToCheckout();
  await pages.checkout.verifyCheckoutPage();
  await pages.checkout.verifyDeliveryAddress();
  await pages.checkout.verifyBillingAddress();
  await pages.checkout.enterOrderComment(checkoutData.comment);
  await pages.checkout.placeOrder();
  await pages.payment.enterCardDetails(checkoutData);
  await pages.payment.submitPayment();
  await pages.order.verifyOrderConfirmation();
  await expect(page.getByText(/Order Placed!/i)).toBeVisible();
});
