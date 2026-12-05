import {
  World,
  setWorldConstructor,
  setDefaultTimeout,
  Before,
  After,
} from '@cucumber/cucumber';

import { chromium } from '@playwright/test';

import type {
  Browser,
  BrowserContext,
  Page,
} from '@playwright/test';

import { LoginPage } from '../../pages/loginPage';

// 1. Store objects used by the scenario
export class LoginWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;
  // Product name -> price shown on the products page, shared between checkout steps
  expectedPrices: Record<string, string> = {};
}

// 2. Tell Cucumber to use our World class
setWorldConstructor(LoginWorld);

// 3. Set the maximum time for each step or hook
setDefaultTimeout(60_000);

// 4. Run before every scenario
Before(async function (this: LoginWorld) {
  this.browser = await chromium.launch({
    headless: false,
  });

  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  this.page.setDefaultTimeout(15_000);
  this.page.setDefaultNavigationTimeout(30_000);

  this.loginPage = new LoginPage(this.page);
});

// 5. Run after every scenario
After(async function (this: LoginWorld) {
  try {
    await this.context?.close();
  } finally {
    await this.browser?.close();
  }
});