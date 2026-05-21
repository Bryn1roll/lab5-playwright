import { test, expect } from '@playwright/test';

test('Yandex Translate - swap languages', async ({ page }) => {
    const testText = 'Hello, this is lab 5 part 2';

    await page.goto('https://translate.yandex.ru/', {
        waitUntil: 'domcontentloaded',
    });

    const inputArea = page.locator('#fakeArea').first();
    await expect(inputArea).toBeVisible();
    await inputArea.fill(testText);
    await expect(inputArea).toContainText(testText);

    const translationOutput = page.getByRole('textbox').nth(1);
    await expect(translationOutput).toBeVisible();
    await expect(translationOutput).not.toHaveText(/^\s*$/);
    const translationText = await translationOutput.textContent()
    console.log('Translated text:', translationText);
    await page.keyboard.press('Control+Alt+v');
    const swapButton = page.getByRole('button', { name: /переключить направление/i });
    await expect(swapButton).toBeVisible();
    await swapButton.click();
});