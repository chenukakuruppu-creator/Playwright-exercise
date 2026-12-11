
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly shoppingCartIcon: Locator;
    readonly checkoutButton:Locator;
    readonly removeButton:Locator;

    constructor(page: Page) {
        this.page = page;
        this.shoppingCartIcon = page.locator('.shopping_cart_link');
        this.checkoutButton = page.getByText("Checkout");
        this.removeButton = page.getByRole('button', { name: 'Remove' });
    }

    getProductName(productName: string): Locator {
        return this.page.getByText(productName, { exact: true });
    }

    getCartItem(productName: string): Locator {
        const productNameLocator = this.page
            .locator('[data-test="inventory-item-name"]')
            .getByText(productName, { exact: true });

        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ has: productNameLocator });
    }

    getProductPrice(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="inventory-item-price"]');
    }

    async verifyProductQuantityDisplayed(productName: string, expectedQuantity: number): Promise<boolean> {
        const productQuantityLocator = this.page.locator(`.cart_item:has-text("${productName}") .cart_quantity`);
        await productQuantityLocator.waitFor({ state: 'visible' });
        const actualQuantityText = await productQuantityLocator.textContent();
        const actualQuantity = parseInt(actualQuantityText || '0', 10);
        return actualQuantity === expectedQuantity;
    }

    async tapCheckoutButton(): Promise<void> {
        await this.checkoutButton.waitFor({ state: 'visible' });
        await this.checkoutButton.click();
    }

    async tapRemoveButton(){
        await this.removeButton.waitFor({ state: 'visible' });
        await this.removeButton.click();
    }
}