import { Page, Locator, expect } from '@playwright/test';

export class GalleryPage {
  private page: Page;
  private galleryPhoto: Locator;
  private nextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.galleryPhoto = page.getByTestId('lazy-image-container').first();
    this.nextButton = page.getByTestId('gallery-single-view-slider-next-button');
  }

  async openPhotoViewer() {
    await expect(this.galleryPhoto).toBeVisible();
    await this.galleryPhoto.click();
    await expect(this.nextButton).toBeVisible();
  }

  private async navigateToNextPhoto() {
    await this.nextButton.click();
  }

  private async waitForTransition(ms: number = 500) {
    await this.page.waitForTimeout(ms);
  }

  async navigateThroughPhotos(count: number) {
    for (let i = 0; i < count; i++) {
      await this.navigateToNextPhoto();
      await this.waitForTransition();
    }
  }
}
