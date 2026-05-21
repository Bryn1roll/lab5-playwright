import { test, expect } from '@playwright/test';

const BASE_URL = 'https://fcim.utm.md/';

test('FCIM — просмотр новостей и галереи', async ({ page }) => {
  await page.goto(BASE_URL);
  // Ищем ссылки новостей
  const newsLinks = page.locator('.post h3 a, .news-item a, article a').first();
  await expect(newsLinks).toBeVisible({ timeout: 10_000 });
  await newsLinks.scrollIntoViewIfNeeded();
  await newsLinks.click();
  // Ждём, что страница новости загрузилась — заголовок должен быть виден
  await expect(page.locator('h1, h2, article h3').first()).toBeVisible({ timeout: 10_000 });
  await page.waitForLoadState('networkidle');
  // Ищем достаточно крупное изображение для открытия галереи
  const allImages = page.locator('img');
  const imageCount = await allImages.count();
  let galleryOpened = false;
  for (let i = 0; i < imageCount; i++) {
    const img = allImages.nth(i);
    const box = await img.boundingBox();
    if (box && box.width > 150 && box.height > 100) {
      await img.scrollIntoViewIfNeeded();
      await img.click();
      galleryOpened = true;
      break;
    }
  }

  if (!galleryOpened) {
    throw new Error('Не удалось найти изображение для открытия галереи');
  }

  // Листаем 5 фотографий клавишей вправо
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(500);
  }
});
