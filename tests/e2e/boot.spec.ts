import { expect, test } from '@playwright/test';

const DESKTOP = { name: 'Omer OS desktop' };

test('first visit boots, shows the splash, then the desktop; a reload skips straight to it', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByText('OmerTek Modular BIOS v4.2.0')).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Starting Omer OS' })).toBeVisible({
    timeout: 4000,
  });
  await expect(page.getByRole('main', DESKTOP)).toBeVisible({ timeout: 4000 });

  await page.reload();
  await expect(page.getByRole('main', DESKTOP)).toBeVisible();
  await expect(page.getByText('OmerTek Modular BIOS v4.2.0')).toHaveCount(0);
});

test('a click skips the boot and the splash', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Skip the boot screen' }).click();
  await page.getByRole('button', { name: 'Skip to the desktop' }).click();
  await expect(page.getByRole('main', DESKTOP)).toBeVisible();
});

test.describe('addresses', () => {
  test.use({ reducedMotion: 'reduce' });

  test('a case study URL opens the desktop with the browser on that case study', async ({
    page,
  }) => {
    await page.goto('/projects/omer-os');
    await expect(page.getByRole('main', DESKTOP)).toBeVisible();
    const browser = page.getByRole('dialog', {
      name: 'Omer OS (this site) — StarSurfer Navigator',
    });
    await expect(browser.getByText('★ CASE STUDY 01 ★')).toBeVisible();
    await expect(page).toHaveTitle('Omer OS (this site) — Omer OS');
  });

  test('an unknown URL shows the blue screen, and any key returns to the desktop', async ({
    page,
  }) => {
    await page.goto('/projects/does-not-exist');
    await expect(page.getByRole('heading', { name: 'OMER OS' })).toBeVisible();
    await page.keyboard.press('Space');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('main', DESKTOP)).toBeVisible();
  });
});
