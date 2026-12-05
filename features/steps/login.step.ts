import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { LoginWorld } from '../support/world';
import { routes, users } from '../../test-data';

Given(
  'I am on the login page',
  async function (this: LoginWorld) {
    await this.loginPage.goto();
  }
);

When(
  'the user logs in with username {string} and password {string}',
  async function (
    this: LoginWorld,
    username: string,
    password: string
  ) {
    await this.loginPage.login(username, password);
  }
);

When(
  'the user logs in as the standard user',
  async function (this: LoginWorld) {
    await this.loginPage.login(users.standard.username, users.standard.password);
  }
);

Then(
  'the user should be redirected to the inventory page',
  async function (this: LoginWorld) {
    await expect(this.page).toHaveURL(routes.inventory);
  }
);

Then(
  'an error message should be displayed',
  async function (this: LoginWorld) {
    await expect(
      this.page.locator('[data-test="error"]')
    ).toBeVisible();
  }
);