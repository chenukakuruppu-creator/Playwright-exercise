
import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly hamburgerMenu: Locator;
    readonly allItemLink: Locator;
    readonly aboutLink: Locator;
    readonly logoutLink: Locator;
    readonly resetAppStateLink: Locator;
    readonly closeMenuButton: Locator;
    readonly cartBadge: Locator;
    readonly removeButton:Locator;
    readonly hamburgerMenuButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.hamburgerMenu = page.getByRole('button', { name: 'Open Menu' });
        this.allItemLink = page.getByRole('button', { name: 'All Items' });
        this.aboutLink = page.getByRole('link', { name: 'About' });
        this.logoutLink = page.getByRole('button', { name: 'Logout' });
        this.resetAppStateLink = page.getByRole('button', { name: 'Reset App State' });
        this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.removeButton = page.getByRole('button', { name: 'Remove' });
        this.hamburgerMenuButton = page.getByRole('button', { name: 'Open Menu' });
    }

    async verifyHamburgerMenuIsVisible(): Promise<boolean> {
        await this.hamburgerMenu.waitFor({ state: 'visible' });
        return await this.hamburgerMenu.isVisible();
    }

    async getItmPrice(itemName: string): Promise<string> {
        const itemPriceLocator = this.page.locator(`.inventory_item:has-text("${itemName}") .inventory_item_price`);
        await itemPriceLocator.waitFor({ state: 'visible' });
        return await itemPriceLocator.textContent() || '';
    }

    async clickHamburgerMenu() {
        await this.hamburgerMenu.waitFor({ state: 'visible' });
        await this.hamburgerMenu.click();
    }

    async verifyAllItemsLinkIsVisible(): Promise<boolean> {
        await this.allItemLink.waitFor({ state: 'visible' });
        return await this.allItemLink.isVisible();
    }

    async verifyAboutLinkIsVisible(): Promise<boolean> {
        await this.aboutLink.waitFor({ state: 'visible' });
        return await this.aboutLink.isVisible();
    }

    async verifyLogoutLinkIsVisible(): Promise<boolean> {
        await this.logoutLink.waitFor({ state: 'visible' });
        return await this.logoutLink.isVisible();
    }

    async verifyResetAppStateLinkIsVisible(): Promise<boolean> {
        await this.resetAppStateLink.waitFor({ state: 'visible' });
        return await this.resetAppStateLink.isVisible();
    }

    async clickCloseMenuButton() {
        await this.closeMenuButton.waitFor({ state: 'visible' });
        await this.closeMenuButton.click();
    }

    async clickAddToCartButtonOfProduct(productName: string) {
        await this.getProductItem(productName)
            .getByRole('button', { name: 'Add to cart' })
            .click();
    }

    async selectProductByName(productName: string) {
        const productLink = this.page.getByText(productName, { exact: true });
        await productLink.waitFor({ state: 'visible' });
        await productLink.click();
    }

    getProductItem(productName: string): Locator {
        const productNameLocator = this.page
            .locator('[data-test="inventory-item-name"]')
            .getByText(productName, { exact: true });

        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ has: productNameLocator });
    }

    async getItemPrice(itemName: string): Promise<string> {
        return this.getProductItem(itemName)
            .locator('[data-test="inventory-item-price"]')
            .innerText();
    }

    async verifyCartBadgeIsVisible(): Promise<boolean> {
        return await this.cartBadge.isVisible();
    }

    async tabRemoveButtonOfProduct(productName: string) {
        const productItem = this.getProductItem(productName);
        const removeButton = productItem.getByRole('button', { name: 'Remove' });
        await removeButton.waitFor({ state: 'visible' });
        await removeButton.click();
    }

    async tapHamburgerMenuButton(){
        await this.hamburgerMenuButton.waitFor({ state: 'visible' });
        await this.hamburgerMenuButton.click();
    }

}