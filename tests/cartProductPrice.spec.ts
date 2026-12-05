import { test, expect } from '../fixtures/test';
import { products, routes } from '../test-data';

const product = products.backpack;

test('cart shows the same product and price as the listing', async ({ loggedInPage: page, homePage, cartPage }) => {
    const listingItem = homePage.getProductItem(product.name);
    await expect(listingItem.locator('[data-test="inventory-item-name"]')).toHaveText(product.name);

    const expectedPrice = await homePage.getItemPrice(product.name);
    expect(expectedPrice).toMatch(/^\$\d+\.\d{2}$/);

    await homePage.clickAddToCartButtonOfProduct(product.name);
    await expect(homePage.cartBadge).toHaveText('1');

    await cartPage.shoppingCartIcon.click();
    await expect(page).toHaveURL(routes.cart);

    const cartItem = cartPage.getCartItem(product.name);
    await expect(cartItem.locator('[data-test="inventory-item-name"]')).toHaveText(product.name);
    await expect(cartPage.getProductPrice(product.name)).toHaveText(expectedPrice);
});
