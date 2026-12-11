import { test, expect } from '../fixtures/test';
import { products, routes } from '../test-data';

const product = products.backpack;

test('Verify whether the product details are displayed correctly', async ({ loggedInPage: page, homePage, productDetailsPage }) => {
    await homePage.selectProductByName(product.name);
    await expect(page.locator('.inventory_details_img')).toBeVisible();

    expect(await productDetailsPage.verifyProductNameIsVisible(product.name)).toBeTruthy();
    expect(await productDetailsPage.verifyProductDescriptionIsVisible(product.description)).toBeTruthy();
    expect(await productDetailsPage.verifyProductPriceIsVisible(product.price)).toBeTruthy();
    expect(await productDetailsPage.verifyProductImageIsVisible(product.name)).toBeTruthy();
});

test('Verify the user can add items to the cart and go to checkout', async ({ loggedInPage: page, homePage, cartPage }) => {
    await homePage.clickAddToCartButtonOfProduct(product.name);
    await expect(homePage.cartBadge).toBeVisible();
    await cartPage.shoppingCartIcon.click();
    await expect(cartPage.getProductName(product.name)).toBeVisible();
    await cartPage.tapCheckoutButton();
    await expect(page).toHaveURL(routes.checkoutInfo);
});

test("Verify user can remove items from the cart", async ({ loggedInPage: page, homePage, cartPage }) => {
    await homePage.clickAddToCartButtonOfProduct(product.name);
    await expect(homePage.cartBadge).toBeVisible();
    await cartPage.shoppingCartIcon.click();
    await expect(cartPage.getProductName(product.name)).toBeVisible();
    await cartPage.tapRemoveButton();
    await expect(cartPage.getProductName(product.name)).not.toBeVisible();

});
