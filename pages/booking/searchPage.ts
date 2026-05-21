import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  private page: Page;
  private searchInput: Locator;
  private firstHotelLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[name="ss"]');
    this.firstHotelLink = page.locator('[data-testid="title-link"]').first();
  }

  async goto() {
    await this.page.goto('https://www.booking.com', { waitUntil: 'domcontentloaded' });
    await expect(this.searchInput).toBeVisible();
  }

  async closeModal() {
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async searchForDestination(destination: string) {
    await this.searchInput.fill(destination);
    await this.searchInput.press('Enter');
    await expect(this.firstHotelLink).toBeVisible();
  }

  async getFirstHotelUrl(): Promise<string | null> {
    const url = await this.firstHotelLink.getAttribute('href');
    expect(url).not.toBeNull();
    return url;
  }
}
