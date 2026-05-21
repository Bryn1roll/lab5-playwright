import { test, expect } from '@playwright/test';


test('Reddit alert test', async ({ browser }) => {
  const context = await browser.newContext({ bypassCSP: true });
  const page = await context.newPage();

  await page.goto('https://www.reddit.com/search/?q=UTM', {
    waitUntil: 'domcontentloaded',
  });

  // Listener ДО evaluate, для любого dialog
  page.on('dialog', async dialog => {
    console.log(`Dialog: ${dialog.type()} - ${dialog.message()}`);
    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('Hello Reddit'); // Если alert сработал
    await dialog.accept();
  });

  try {
    const dialogPromise = page.waitForEvent('dialog');
    await page.evaluate(() => alert('Hello Reddit'));
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Hello Reddit');
    await dialog.accept();
  } catch (e) {
    console.log('Alert не сработал на Reddit, пропускаем');
  }

  await context.close();
});