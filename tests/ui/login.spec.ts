import { test, expect } from '../../fixtures/pageFixtures';
import users from '../../test-data/users.json';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user sees an error @regression', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });

  // Data-driven: one test per row in users.json
  for (const data of users.invalidLogins) {
    test(`shows error for ${data.case} @regression`, async ({ loginPage }) => {
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage).toContainText(data.error);
    });
  }

  test('user can log out @regression', async ({ loggedInPage, loginPage }) => {
    await loggedInPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
