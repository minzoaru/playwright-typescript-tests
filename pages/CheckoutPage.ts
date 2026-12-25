import { type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly checkoutButton: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly confirmation: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.confirmation = page.locator('[data-test="complete-header"]');
    this.error = page.locator('[data-test="error"]');
  }

  async fillDetails(first: string, last: string, postalCode: string): Promise<void> {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  /** Reads the dollar amount from labels such as "Item total: $39.98". */
  async amount(label: Locator): Promise<number> {
    const text = await label.innerText();
    return Number(text.split('$')[1]);
  }
}
