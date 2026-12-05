import { test, expect } from '../fixtures/test';
import { messages, routes, users } from '../test-data';

test('should login successfully with valid credentials', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(routes.inventory);
});

const invalidLogins = [
    { title: 'valid username and wrong password', user: users.wrongPassword },
    { title: 'wrong username and valid password', user: users.wrongUsername },
    { title: 'wrong username and wrong password', user: users.invalid },
];

for (const { title, user } of invalidLogins) {
    test(`should show an error with ${title}`, async ({ loginPage }) => {
        await loginPage.goto();
        await loginPage.login(user.username, user.password);
        expect(await loginPage.verifyErrorMessageDisplayed()).toBeTruthy();
    });
}

test('should show an error for a locked out user', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await expect(page.locator('[data-test="error"]')).toHaveText(messages.login.lockedOut);
    await expect(page).toHaveURL(routes.login);
});
