import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { LoginWorld } from '../support/world';
import { HomePage } from '../../pages/homePage';

When("the user taps the hamburger menu button", async function (this: LoginWorld) {
    const homePage = new HomePage(this.page);
    await homePage.tapHamburgerMenuButton();
});

Then("all the items in the hamburger menu should be visible", async function (this: LoginWorld) {
    const homePage = new HomePage(this.page);
    await expect(homePage.allItemLink).toBeVisible();
    await expect(homePage.aboutLink).toBeVisible();
    await expect(homePage.logoutLink).toBeVisible();
    await expect(homePage.resetAppStateLink).toBeVisible();
});


