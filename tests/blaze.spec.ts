import { test, expect } from '@playwright/test';

test('Registration on Demoblaze', async ({ page }) => {
  const username = `user_${Date.now().toString().slice(-8)}`;
  const password = 'Pass123!';
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Sign up' }).click();
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toContain('Sign up successful');
    await dialog.accept();
  });
  await page.locator('#sign-username').fill(username);
  await page.locator('#sign-password').fill(password);
  await page.getByRole('button', { name: 'Sign up' }).click();
 // авторизация под новой учеткой
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill(username);
  await page.locator('#loginpassword').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  const welcomeMessage = page.getByRole('link', { name: `Welcome ${username}` });
  await page.waitForTimeout(5000);
 
  // await expect(page.getByRole('link', { name: 'Welcome' + username })).toBeVisible();
  // console.log(`Зарегистрирован и авторизован пользователь: ${username}`);


});
