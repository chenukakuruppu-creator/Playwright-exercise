import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;

    }

    async verifyProductImageIsVisible(imageName: string): Promise<boolean> {
        const productImage = this.page.getByRole('img', { name: imageName });
        await productImage.waitFor({ state: 'visible' });
        return await productImage.isVisible();
    }

    async verifyProductDescriptionIsVisible(description: string): Promise<boolean> {
        const productDescriptionLocator = this.page.locator('[data-test="inventory-item-desc"]');
        await productDescriptionLocator.waitFor({ state: 'visible' });

        const actualText = await productDescriptionLocator.textContent();
        return actualText?.includes(description) ?? false;
    }

    async verifyProductPriceIsVisible(price: string): Promise<boolean> {
        const productPriceLocator = this.page.getByText(price, { exact: true });
        await productPriceLocator.waitFor({ state: 'visible' });
        return await productPriceLocator.isVisible();
    }

    async verifyAddToCartButtonIsVisible(): Promise<boolean> {
        const addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
        await addToCartButton.waitFor({ state: 'visible' });
        return await addToCartButton.isVisible();
    }

    async verifyProductNameIsVisible(productName: string): Promise<boolean> {
        const productNameLocator = this.page.getByText(productName, { exact: true });
        await productNameLocator.waitFor({state:'visible'});
        return await productNameLocator.isVisible();
    }

}