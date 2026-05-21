import { test } from '@playwright/test';
import { SearchPage } from '../pages/booking/searchPage';
import { HotelPage } from '../pages/booking/hotelPage';
import { GalleryPage } from '../pages/booking/galleryPage';

test('Booking - gallery navigation', async ({ page }) => {
  // Инициализируем page objects
  const searchPage = new SearchPage(page);
  const hotelPage = new HotelPage(page);
  const galleryPage = new GalleryPage(page);
  // Переходим на Booking.com и ищем отель
  await searchPage.goto();
  await searchPage.closeModal();
  await searchPage.searchForDestination('Chisinau');

  // Получаем URL первого отеля и переходим на его страницу
  const hotelUrl = await searchPage.getFirstHotelUrl();
  await hotelPage.goto(hotelUrl!);

  // Открываем галерею и просматриваем фотографии
  await hotelPage.openGallery();
  await galleryPage.openPhotoViewer();

  // Листаем 5 фотографий
  await galleryPage.navigateThroughPhotos(5);
});

