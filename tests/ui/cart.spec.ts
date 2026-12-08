import { test, expect } from '../../fixtures/pageFixtures';
import checkoutData from '../../test-data/checkout.json';

test.describe('Shopping cart', () => {
  test('add multiple products to cart @smoke', async ({ loggedInPage, cartPage }) => {
    for (const product of checkoutData.products) {
      await loggedInPage.addToCart(product);
    }

    await expect(loggedInPage.cartBadge).toHaveText(String(checkoutData.products.length));

    await loggedInPage.openCart();
    expect(await cartPage.getItemNames()).toEqual(checkoutData.products);
  });

  test('remove product from inventory page @regression', async ({ loggedInPage }) => {
    await loggedInPage.addToCart('Sauce Labs Backpack');
    await expect(loggedInPage.cartBadge).toHaveText('1');

    await loggedInPage.removeFromCart('Sauce Labs Backpack');
    await expect(loggedInPage.cartBadge).toBeHidden();
  });

  test('remove product from cart page @regression', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart('Sauce Labs Backpack');
    await loggedInPage.addToCart('Sauce Labs Bike Light');
    await loggedInPage.openCart();

    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.cartItems).toHaveCount(1);
    expect(await cartPage.getItemNames()).toEqual(['Sauce Labs Bike Light']);
  });
});
