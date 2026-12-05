import { Page, Locator } from '@playwright/test';

/**
 * Covers the three checkout screens on Sauce Demo:
 *  1. checkout-step-one.html  – "Your Information" form
 *  2. checkout-step-two.html  – "Overview" (items, totals, Finish)
 *  3. checkout-complete.html  – order confirmation
 */
export class CheckoutPage {
    readonly page: Page;

    // Step one: your information
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    // Step two: overview
    readonly itemTotalLabel: Locator;
    readonly taxLabel: Locator;
    readonly totalLabel: Locator;
    readonly finishButton: Locator;

    // Complete
    readonly completeHeader: Locator;
    readonly completeText: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');

        this.itemTotalLabel = page.locator('[data-test="subtotal-label"]');
        this.taxLabel = page.locator('[data-test="tax-label"]');
        this.totalLabel = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');

        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.completeText = page.locator('[data-test="complete-text"]');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
    }

    async fillCustomerInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async clickFinish() {
        await this.finishButton.click();
    }

    async clickBackHome() {
        await this.backHomeButton.click();
    }

    getOverviewItem(productName: string): Locator {
        const nameLocator = this.page
            .locator('[data-test="inventory-item-name"]')
            .getByText(productName, { exact: true });

        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ has: nameLocator });
    }

    getOverviewItemPrice(productName: string): Locator {
        return this.getOverviewItem(productName).locator('[data-test="inventory-item-price"]');
    }

    /** Pulls the dollar amount out of labels like "Item total: $39.98". */
    static parseAmount(text: string): number {
        const match = text.match(/\$(\d+(?:\.\d{2})?)/);
        if (!match) {
            throw new Error(`No dollar amount found in "${text}"`);
        }
        return parseFloat(match[1]);
    }

    async getItemTotal(): Promise<number> {
        return CheckoutPage.parseAmount(await this.itemTotalLabel.innerText());
    }

    async getTax(): Promise<number> {
        return CheckoutPage.parseAmount(await this.taxLabel.innerText());
    }

    async getTotal(): Promise<number> {
        return CheckoutPage.parseAmount(await this.totalLabel.innerText());
    }
}
