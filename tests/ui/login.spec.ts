import { test, expect, LOCKED_USER, PASSWORD, STANDARD_USER } from '../../fixtures/test';

test.describe('Login', () => {
  test('valid user reaches the products page', async ({ page, loginPage }) => {
    await loginPage.login(STANDARD_USER, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  const invalidLogins = [
    { name: 'wrong password', user: STANDARD_USER, password: 'wrong', error: 'do not match' },
    { name: 'locked user', user: LOCKED_USER, password: PASSWORD, error: 'locked out' },
    { name: 'empty username', user: '', password: PASSWORD, error: 'Username is required' },
    { name: 'empty password', user: STANDARD_USER, password: '', error: 'Password is required' },
  ];

  for (const { name, user, password, error } of invalidLogins) {
    test(`shows an error for ${name}`, async ({ page, loginPage }) => {
      await loginPage.login(user, password);
      await expect(loginPage.error).toContainText(error);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }

  test('products page cannot be opened without signing in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText('You can only access');
  });
});
