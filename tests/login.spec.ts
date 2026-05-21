import { test, expect } from '@playwright/test';

test('Login', async ({ page }) => {
    const username = 'student'   // это антипатерн и такое нужно выносить в ENV,
    //  но это оверикил для данной задачи
    const password = 'Password123';

    await page.goto('https://practicetestautomation.com/practice-test-login/', {
        waitUntil: 'domcontentloaded',
    });
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    await usernameInput.fill(username);
    await passwordInput.fill(password);
    await page.getByRole('button', { name: 'Submit' }).click();
    const successMessage = page.getByRole('heading', { name: 'Logged In Successfully' });
    await expect(successMessage).toBeVisible();

});