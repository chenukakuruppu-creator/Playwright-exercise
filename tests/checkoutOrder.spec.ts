import { test, expect } from '../fixtures/test';
import { CheckoutPage } from '../pages/checkoutPage';
import { customers, messages, missingCustomerInfo, products, routes } from '../test-data';

const productsToBuy = [products.backpack.name, products.bikeLight.name];
const customer = customers.valid;

test.describe('Sauce Demo - add to cart and place an order', () => {
    test('user can add items to the cart, check out and place an order', async ({
        loggedInPage: page,
        homePage,
        cartPage,
        checkoutPage,
    }) => {
        // 1. Add products to the cart, remembering their listing prices
        const expectedPrices: Record<string, string> = {};
        for (const [index, product] of productsToBuy.entries()) {
            expectedPrices[product] = await homePage.getItemPrice(product);
            await homePage.clickAddToCartButtonOfProduct(product);

            await expect(homePage.getProductItem(product).getByRole('button', { name: 'Remove' })).toBeVisible();
            await expect(homePage.cartBadge).toHaveText(String(index + 1));
        }

        // 2. Open the cart and verify its contents
        await cartPage.shoppingCartIcon.click();
        await expect(page).toHaveURL(routes.cart);
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(productsToBuy.length);
        for (const product of productsToBuy) {
            await expect(cartPage.getCartItem(product)).toBeVisible();
            await expect(cartPage.getProductPrice(product)).toHaveText(expectedPrices[product]);
        }

        // 3. Checkout step one: customer information
        await cartPage.tapCheckoutButton();
        await expect(page).toHaveURL(routes.checkoutInfo);
        await checkoutPage.fillCustomerInformation(customer.firstName, customer.lastName, customer.postalCode);
        await checkoutPage.clickContinue();

        // 4. Checkout step two: overview and totals
        await expect(page).toHaveURL(routes.checkoutOverview);
        for (const product of productsToBuy) {
            await expect(checkoutPage.getOverviewItem(product)).toBeVisible();
            await expect(checkoutPage.getOverviewItemPrice(product)).toHaveText(expectedPrices[product]);
        }

        const expectedItemTotal = productsToBuy
            .map((p) => CheckoutPage.parseAmount(expectedPrices[p]))
            .reduce((sum, price) => sum + price, 0);

        const itemTotal = await checkoutPage.getItemTotal();
        const tax = await checkoutPage.getTax();
        const total = await checkoutPage.getTotal();

        expect(itemTotal).toBeCloseTo(expectedItemTotal, 2);
        expect(tax).toBeGreaterThan(0);
        expect(total).toBeCloseTo(itemTotal + tax, 2);

        // 5. Place the order
        await checkoutPage.clickFinish();
        await expect(page).toHaveURL(routes.checkoutComplete);
        await expect(checkoutPage.completeHeader).toHaveText(messages.order.completeHeader);
        await expect(checkoutPage.completeText).toContainText(messages.order.completeText);

        // 6. Cart is empty after the order
        await expect(homePage.cartBadge).toBeHidden();
        await checkoutPage.clickBackHome();
        await expect(page).toHaveURL(routes.inventory);
        await expect(homePage.cartBadge).toBeHidden();
    });

    for (const info of missingCustomerInfo) {
        test(`checkout shows "${info.error}"`, async ({ loggedInPage: page, homePage, cartPage, checkoutPage }) => {
            await homePage.clickAddToCartButtonOfProduct(products.backpack.name);
            await cartPage.shoppingCartIcon.click();
            await cartPage.tapCheckoutButton();

            await checkoutPage.fillCustomerInformation(info.firstName, info.lastName, info.postalCode);
            await checkoutPage.clickContinue();

            await expect(checkoutPage.errorMessage).toHaveText(info.error);
            await expect(page).toHaveURL(routes.checkoutInfo);
        });
    }
});
