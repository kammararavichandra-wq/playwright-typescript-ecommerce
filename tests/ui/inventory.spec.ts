import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Product listing', () => {
  test('sort products by name Z to A @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('za');

    const names = await loggedInPage.getAllNames();
    const expected = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(expected);
  });

  test('sort products by price low to high @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('lohi');

    const prices = await loggedInPage.getAllPrices();
    const expected = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expected);
  });

  test('sort products by price high to low @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('hilo');

    const prices = await loggedInPage.getAllPrices();
    const expected = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(expected);
  });
});
