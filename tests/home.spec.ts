import { test, expect } from '../fixtures/test';

test('Verify all the hamburger menu items are visible', async ({ loggedInPage: page, homePage }) => {
    await homePage.tapHamburgerMenuButton();
    await expect(homePage.allItemLink).toBeVisible();
    await expect(homePage.aboutLink).toBeVisible();
    await expect(homePage.logoutLink).toBeVisible();
    await expect(homePage.resetAppStateLink).toBeVisible();
});




