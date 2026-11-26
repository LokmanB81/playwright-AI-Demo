import { expect, test } from '@playwright/test';

const mapsSearchUrl =
  'https://www.google.com/maps/search/n%C3%B6bet%C3%A7i%20eczane%20D%C3%BCzce%20Merkez/@40.83872,31.162609,13z?hl=tr';
const origin = 'Beyciler Mahallesi, Düzce';

function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

test('Google Maps’teki ilk eczane sonucuna Beyciler’den yol tarifi alır', async ({ page }) => {
  const searchResponse = await page.goto(mapsSearchUrl);
  if (searchResponse?.status() === 403) {
    throw new Error('Google Haritalar arama isteğine 403 Forbidden yanıtı verdi.');
  }
  await expect(page).toHaveURL(/google\.com\/maps\/search\//);

  const firstResult = page.getByRole('article').first();
  await expect(firstResult).toBeVisible();

  const pharmacyName = (await firstResult.getByRole('link').first().innerText()).trim();
  expect(pharmacyName, 'Google Maps ilk eczane sonucunun adı bulunamadı.').not.toBe('');
  test.info().annotations.push({ type: 'İlk eczane sonucu', description: pharmacyName });

  await firstResult.getByRole('button', { name: /yol tarifi al/i }).click();

  const originInput = page.getByRole('textbox', { name: /^Başlangıç noktası/i });
  await expect(originInput).toBeVisible();
  await originInput.fill(origin);
  await originInput.press('Enter');
  await expect(originInput).toHaveValue(/Beyciler/i);

  const destinationInput = page.getByRole('textbox', { name: /^Hedef/i });
  await expect(destinationInput).toBeVisible();
  await expect(
    page.getByRole('link', { name: /Araba sürme \d+ dk\./i }).first(),
  ).toBeVisible();

  const destinationLabel = await destinationInput.getAttribute('aria-label');
  expect(
    normalizeText(destinationLabel ?? ''),
    'Google Maps hedefi ilk arama sonucu olarak doğrulayamadı.',
  ).toContain(normalizeText(pharmacyName));
});
