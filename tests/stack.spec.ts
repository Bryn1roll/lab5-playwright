import { test, expect } from '@playwright/test';

test('view random questions from Stack Overflow', async ({ browser }) => {
  const context = await browser.newContext({
    bypassCSP: true,
    locale: 'ru-RU',
    timezoneId: 'Europe/Moscow',
    extraHTTPHeaders: {
      'Accept-Language': 'ru-RU,ru;q=0.9,en;q=0.8',
    },
  });
  const page = await context.newPage();
  await page.goto('https://ru.stackoverflow.com/questions', {
    waitUntil: 'load',
    timeout: 30000,
  });

  const questionLinks = page.locator('h3 a[href*="/questions/"]');
  await expect(questionLinks.first()).toBeVisible({ timeout: 15000 });
  const links = await questionLinks.evaluateAll((els) =>
    els.map((el) => (el as HTMLAnchorElement).href),
  );
  expect(links.length, 'Should find at least one question link').toBeGreaterThan(0);
  const count = Math.min(5, links.length);
  const selected = links.sort(() => Math.random() - 0.5).slice(0, count);
  for (let i = 0; i < selected.length; i++) {
    await page.goto(selected[i], { waitUntil: 'load', timeout: 30000 });
    await expect(page.locator('#question-header, .question')).toBeVisible({
      timeout: 15000,
    });
    await page.evaluate(() => window.scrollBy(0, 300));
  }
  await context.close();
});
