import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;
  readonly itemTotalLabel: Locator;
  readonly itemPrices: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.errorMessage = page.getByTestId('error');
    this.itemTotalLabel = page.locator('.summary_subtotal_label');
    this.itemPrices = page.locator('.inventory_item_price');
    this.completeHeader = page.locator('.complete-header');
  }

  async fillCustomerInfo(info: CustomerInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
    await this.continueButton.click();
  }

  async getItemTotal(): Promise<number> {
    const text = (await this.itemTotalLabel.textContent()) ?? '';
    return Number(text.replace(/[^0-9.]/g, ''));
  }

  async getSumOfItemPrices(): Promise<number> {
    const prices = await this.itemPrices.allTextContents();
    const sum = prices.reduce((total, p) => total + Number(p.replace('$', '')), 0);
    return Math.round(sum * 100) / 100;
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
