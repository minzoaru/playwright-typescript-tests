import { test, expect } from '../../fixtures/test';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Shopping', () => {
  test('sorts products by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sort.selectOption('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('cart badge follows added and removed items', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.addToCart(BIKE_LIGHT);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart(BACKPACK);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('completes an order with the correct total', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.addToCart(BIKE_LIGHT);
    await inventoryPage.cartLink.click();
    await checkoutPage.checkoutButton.click();
    await checkoutPage.fillDetails('Test', 'User', '54000');

    const subtotal = await checkoutPage.amount(checkoutPage.subtotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);
    expect(subtotal).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finishButton.click();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
  });

  test('checkout requires a postal code', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.cartLink.click();
    await checkoutPage.checkoutButton.click();
    await checkoutPage.fillDetails('Test', 'User', '');
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
