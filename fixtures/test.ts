import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// Public demo accounts, shown on the Sauce Demo login page.
export const PASSWORD = 'secret_sauce';
export const STANDARD_USER = 'standard_user';
export const LOCKED_USER = 'locked_out_user';

type Fixtures = {
  loginPage: LoginPage;
  /** Inventory page, already signed in as the standard user. */
  inventoryPage: InventoryPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
  inventoryPage: async ({ page, loginPage }, use) => {
    await loginPage.login(STANDARD_USER, PASSWORD);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.title).toHaveText('Products');
    await use(inventoryPage);
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect };
