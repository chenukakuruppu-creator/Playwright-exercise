import { test, expect } from '@playwright/test';
import { fitconnect, fitconnectConfigured } from '../test-data/fitconnect';

// Logins come from .env (FITCONNECT_* variables). Without them these tests are skipped.
test.skip(!fitconnectConfigured, 'Set the FITCONNECT_* variables in .env to run the FitConnect tests');

test("Login with valid credentials",async({ page })=>{
    await page.goto(fitconnect.loginUrl);
    await page.getByPlaceholder("Email").fill(fitconnect.admin.email);
    await page.getByPlaceholder("Password").fill(fitconnect.admin.password);
    await page.getByRole('button',{name:"Login"}).click();
    await expect(page).toHaveURL(fitconnect.dashboardUrl, { timeout: 10000 });
    await expect(page.getByText("Dashboard")).toBeVisible({ timeout: 10000 });
})

test("Verify user unable to login with invalid credentials",async({page})=>{
    await page.goto(fitconnect.loginUrl);
    await page.getByLabel("Email").fill(fitconnect.invalid.email);
    await page.getByLabel("Password").fill(fitconnect.invalid.password);
    await page.getByText("Login").click();
    await expect(page.getByText("Unable to log in with provided credentials")).toBeVisible({ timeout: 10000 });
})

test("Verify the user can explore live demo video",async({page})=>{

    await page.goto(fitconnect.loginUrl);
    await page.getByRole('link',{name:'Explore a live demo'}).click();
    await expect(page.getByText("Explore a live demo")).toBeVisible({timeout:10000});
    await page.getByRole('button',{name:"Start demo"}).click();
})

test("Verify user can reset password",async({page})=>{

    await page.goto(fitconnect.loginUrl);
    await page.getByRole('link',{name:'Forgot Password?'}).click();
    await expect(page.getByText("Reset your password").nth(0)).toBeVisible({ timeout: 10000 });
    await page.getByPlaceholder("johndoe@email.com").fill(fitconnect.resetEmail);
    await page.getByRole('button',{name:"Send reset link"}).click();
    await expect(page.getByText("Email Sent")).toBeVisible({ timeout: 10000 });
})

//Using the getBy Role

test("verify the user can login as a branchn admin",async({page})=>{

    await page.goto(fitconnect.loginUrl);
    await page.getByRole('textbox',{name:"Email"}).fill(fitconnect.branchAdmin.email);
    await page.getByRole('textbox',{name:"Password"}).fill(fitconnect.branchAdmin.password);
    await page.getByRole('button',{name:"Login"}).click();
    await expect(page).toHaveURL(fitconnect.dashboardUrl, { timeout: 10000 });

})

test("Verify that the coach can login to the admin portal",async({page})=>{
    //In here I am using the XPath locators
    await page.goto(fitconnect.loginUrl);
    await page.locator('//input[@id="email"]').fill(fitconnect.coach.email);
    await page.locator('//input[@id="password"]').fill(fitconnect.coach.password);
    await page.getByRole('button',{name:"Login"}).click();
    await expect(page).toHaveURL(fitconnect.dashboardUrl, { timeout: 10000 });
    await expect(page.getByText("Dashboard")).toBeVisible({ timeout: 10000 });
})
