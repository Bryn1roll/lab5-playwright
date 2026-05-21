import { test } from '@playwright/test';

test('click upvote buttons on a test feed', async ({ page }) => {
    const targetLikes = 10;
    let counter = 0;
    const processed = new Set<number>();

    await page.goto('https://pikabu.ru/', {
        waitUntil: 'domcontentloaded',
    });
    while (counter < targetLikes) {
        const buttons = page.locator('.story__rating-up');
        const count = await buttons.count();
        let clickedInThisPass = false;
        for (let i = 0; i < count; i++) {
            if (counter >= targetLikes) break;
            if (processed.has(i)) continue;
            const button = buttons.nth(i);
            await page.keyboard.press('PageDown');
            await button.click();
            await page.keyboard.press('Escape'); // Close any potential popups 
            processed.add(i);
            counter++;
            clickedInThisPass = true;
        }
    }
});