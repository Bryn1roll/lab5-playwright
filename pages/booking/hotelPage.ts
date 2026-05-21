import { Page, Locator, expect } from '@playwright/test';

export class HotelPage {
  private page: Page;
  private gallery: Locator;

  constructor(page: Page) {
    this.page = page;
    this.gallery = page.getByRole('region', { name: /photo gallery/i });
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async openGallery() {
    await expect(this.gallery).toBeVisible();
    await this.gallery.click();
  }
}
