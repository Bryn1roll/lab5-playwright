import { test } from '@playwright/test';

test('Random Wiki Alerts', async ({ page }) => {
    // Автоматически закрываем alert, чтобы тест не завис
    page.on('dialog', dialog => dialog.accept());

    for (let i = 0; i < 5; i++) {
        // Переход на случайную статью
        await page.goto('https://ru.m.wikipedia.org/wiki/Special:Random');
        await page.waitForLoadState('networkidle');
        const title = await page.locator('.mw-page-title-main').nth(0).innerText();
        console.log(`Открыта статья: ${title}`);
        // Вызов алерта с названием статьи (берем текст из тега h1)
        await page.evaluate(() => alert(document.querySelector('h1')!.innerText));

    }
});