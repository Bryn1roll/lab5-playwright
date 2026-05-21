import { test, expect } from '@playwright/test';

test('Yandex search - search results are displayed', async ({ page }) => {
  const query = 'автоматизация тестирования Playwright Typescript';

  await page.goto('https://yandex.ru/', {
    waitUntil: 'domcontentloaded',
  });

  const searchInput = page.locator('#text');
  await expect(searchInput).toBeVisible();
  await expect(searchInput).toBeEditable();

  await searchInput.fill(query);
  await expect(searchInput).toHaveValue(query);

  await searchInput.press('Enter');

  await expect(page).toHaveURL(/search/i);

  const searchResults = page.locator('#search-result');
  await expect(searchResults).toBeVisible();

  const resultItems = searchResults.locator('li, .serp-item');
  await expect(resultItems.first()).toBeVisible();
});