import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { LoginWorld } from '../support/world';
import { HomePage } from '../../pages/homePage';
import { CartPage } from '../../pages/cartPage';
import { CheckoutPage } from '../../pages/checkoutPage';
import { messages, routes } from '../../test-data';

When(
    'the user adds the following products to the cart:',
    async function (this: LoginWorld, table: DataTable) {
        const home = new HomePage(this.page);

        for (const { product } of table.hashes()) {
            this.expectedPrices[product] = await home.getItemPrice(product);
            await home.clickAddToCartButtonOfProduct(product);
            await expect(
                home.getProductItem(product).getByRole('button', { name: 'Remove' })
            ).toBeVisible();
        }
    }
);

Then(
    'the cart badge should show {string}',
    async function (this: LoginWorld, count: string) {
        const home = new HomePage(this.page);
        await expect(home.cartBadge).toHaveText(count);
    }
);

Then(
    'the cart should contain the selected products with their listed prices',
    async function (this: LoginWorld) {
        const cartPage = new CartPage(this.page);
        const products = Object.keys(this.expectedPrices);

        await expect(this.page).toHaveURL(routes.cart);
        await expect(this.page.locator('[data-test="inventory-item"]')).toHaveCount(products.length);

        for (const product of products) {
            await expect(cartPage.getCartItem(product)).toBeVisible();
            await expect(cartPage.getProductPrice(product)).toHaveText(this.expectedPrices[product]);
        }
    }
);

When(
    'the user proceeds to checkout',
    async function (this: LoginWorld) {
        const cartPage = new CartPage(this.page);
        await cartPage.tapCheckoutButton();
        await expect(this.page).toHaveURL(routes.checkoutInfo);
    }
);

When(
    'the user enters first name {string}, last name {string} and postal code {string}',
    async function (this: LoginWorld, firstName: string, lastName: string, postalCode: string) {
        const checkout = new CheckoutPage(this.page);
        await checkout.fillCustomerInformation(firstName, lastName, postalCode);
    }
);

When(
    'the user continues to the order overview',
    async function (this: LoginWorld) {
        const checkout = new CheckoutPage(this.page);
        await checkout.clickContinue();
    }
);

Then(
    'the overview should list the selected products with their listed prices',
    async function (this: LoginWorld) {
        const checkout = new CheckoutPage(this.page);

        await expect(this.page).toHaveURL(routes.checkoutOverview);
        for (const [product, price] of Object.entries(this.expectedPrices)) {
            await expect(checkout.getOverviewItem(product)).toBeVisible();
            await expect(checkout.getOverviewItemPrice(product)).toHaveText(price);
        }
    }
);

Then(
    'the item total should equal the sum of the product prices',
    async function (this: LoginWorld) {
        const checkout = new CheckoutPage(this.page);

        const expectedItemTotal = Object.values(this.expectedPrices)
            .map((price) => CheckoutPage.parseAmount(price))
            .reduce((sum, price) => sum + price, 0);

        expect(await checkout.getItemTotal()).toBeCloseTo(expectedItemTotal, 2);
    }
);

Then(
    'the order total should equal the item total plus tax',
    async function (this: LoginWorld) {
        const checkout = new CheckoutPage(this.page);

        const itemTotal = await checkout.getItemTotal();
        const tax = await checkout.getTax();

        expect(tax).toBeGreaterThan(0);
        expect(await checkout.getTotal()).toBeCloseTo(itemTotal + tax, 2);
    }
);

When(
    'the user finishes the order',
    async function (this: LoginWorld) {
        const checkout = new CheckoutPage(this.page);
        await checkout.clickFinish();
    }
);

Then(
    'the order confirmation {string} should be displayed',
    async function (this: LoginWorld, message: string) {
        const checkout = new CheckoutPage(this.page);

        await expect(this.page).toHaveURL(routes.checkoutComplete);
        await expect(checkout.completeHeader).toHaveText(message);
        await expect(checkout.completeText).toContainText(messages.order.completeText);
    }
);

Then(
    'the cart should be empty',
    async function (this: LoginWorld) {
        const home = new HomePage(this.page);
        const checkout = new CheckoutPage(this.page);

        await expect(home.cartBadge).toBeHidden();
        await checkout.clickBackHome();
        await expect(this.page).toHaveURL(routes.inventory);
        await expect(home.cartBadge).toBeHidden();
    }
);

Then(
    'the checkout error {string} should be displayed',
    async function (this: LoginWorld, error: string) {
        const checkout = new CheckoutPage(this.page);

        await expect(checkout.errorMessage).toHaveText(error);
        await expect(this.page).toHaveURL(routes.checkoutInfo);
    }
);
