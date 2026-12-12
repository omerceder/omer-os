import { expect, test } from '@playwright/test';

// Reduced motion skips the boot screens, so these start on the desktop.
test.use({ reducedMotion: 'reduce' });

test('loads the desktop with a clean console', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');

  await expect(page.getByRole('main', { name: 'Omer OS desktop' })).toBeVisible();
  await expect(page).toHaveTitle(/Omer OS/);
  expect(errors).toEqual([]);
});
