// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';
import { routes } from '../test-data/routes';
import { messages } from '../test-data/messages';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.getByText(messages.login.invalidCredentials);
  }

  async goto() {
    await this.page.goto(routes.login);
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  async verifyErrorMessageDisplayed(): Promise<boolean> {
    await this.errorMessage.waitFor({ state: 'visible' });
    return await this.errorMessage.isVisible();
  }
}