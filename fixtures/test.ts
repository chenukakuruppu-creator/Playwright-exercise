import { test as base, expect, type Page } from '@playwright/test';

import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { ProductDetailsPage } from '../pages/productDetailsPage';
import { routes, users } from '../test-data';

type Fixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    productDetailsPage: ProductDetailsPage;
    /** A page already logged in as the standard user, on the products page. */
    loggedInPage: Page;
};

export const test = base.extend<Fixtures>({
    loginPage: async ({ page }, use) => use(new LoginPage(page)),
    homePage: async ({ page }, use) => use(new HomePage(page)),
    cartPage: async ({ page }, use) => use(new CartPage(page)),
    checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
    productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),

    loggedInPage: async ({ page, loginPage }, use) => {
        await loginPage.goto();
        await loginPage.login(users.standard.username, users.standard.password);
        await expect(page).toHaveURL(routes.inventory);
        await use(page);
    },
});

export { expect };
