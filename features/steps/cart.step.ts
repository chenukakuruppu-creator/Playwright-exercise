import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { LoginWorld } from '../support/world';
import { HomePage } from '../../pages/homePage';
import { CartPage } from '../../pages/cartPage';

When(
    'the user adds {string} to the cart',
    async function (this: LoginWorld, productName: string) {
        const home = new HomePage(this.page);

        await home.clickAddToCartButtonOfProduct(productName);
    }
);

Then(
    'the cart badge should be visible',
    async function (this: LoginWorld) {
        const home = new HomePage(this.page);

        const isVisible = await home.verifyCartBadgeIsVisible();
        expect(isVisible).toBeTruthy();
    }
);

When(
    'the user opens the shopping cart',
    async function (this: LoginWorld) {
        const cartPage = new CartPage(this.page);

        await cartPage.shoppingCartIcon.click();
    }
);

Then(
    '{string} should be displayed in the cart',
    async function (this: LoginWorld, productName: string) {
        const cartPage = new CartPage(this.page);

        await expect(
            cartPage.getProductName(productName)
        ).toBeVisible();
    }
);

When(
    'the user removes {string} from the cart',
    async function (this: LoginWorld, productName: string) {
        const cartPage = new CartPage(this.page);

        await cartPage.getCartItem(productName)
            .getByRole('button', { name: 'Remove' })
            .click();
    }
);

Then(
    '{string} should not be displayed in the cart',
    async function (this: LoginWorld, productName: string) {
        const cartPage = new CartPage(this.page);
        await expect(
            cartPage.getProductName(productName)
        ).not.toBeVisible();
    }
);