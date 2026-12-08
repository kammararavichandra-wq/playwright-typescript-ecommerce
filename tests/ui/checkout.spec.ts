import { test, expect } from '../../fixtures/pageFixtures';
import checkoutData from '../../test-data/checkout.json';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedInPage }) => {
    for (const product of checkoutData.products) {
      await loggedInPage.addToCart(product);
    }
    await loggedInPage.openCart();
  });

  test('complete end-to-end order @smoke', async ({ cartPage, checkoutPage, page }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(checkoutData.customer);

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Item total shown on the page must equal the sum of item prices
    expect(await checkoutPage.getItemTotal()).toBe(await checkoutPage.getSumOfItemPrices());

    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    expect(await checkoutPage.getCartCount()).toBe(0);
  });

  // Data-driven validation of required fields
  for (const data of checkoutData.missingFields) {
    test(`shows error when ${data.case} is missing @regression`, async ({ cartPage, checkoutPage }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillCustomerInfo(data);

      await expect(checkoutPage.errorMessage).toContainText(data.error);
    });
  }
});
