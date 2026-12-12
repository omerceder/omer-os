import { expect, test } from '@playwright/test';
import { openWithRun } from './helpers';

test.use({ reducedMotion: 'reduce' });

const SCREEN_SAVER = { name: 'Omer OS screen saver' } as const;

test('the screen saver starts after two idle minutes, and input wakes the desktop', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('/');
  await expect(page.getByRole('dialog', { name: /StarSurfer Navigator$/ })).toBeVisible();
  await page.clock.runFor(60_000);
  await expect(page.getByRole('heading', SCREEN_SAVER)).toHaveCount(0);
  await page.clock.runFor(60_000);
  await expect(page.getByRole('heading', SCREEN_SAVER)).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.getByRole('heading', SCREEN_SAVER)).toHaveCount(0);
});

test('Control Panel in My Computer opens the screen saver', async ({ page, isMobile }) => {
  await page.goto('/');
  await openWithRun(page, 'my computer');
  const controlPanel = page.getByRole('button', { name: 'Control Panel' });
  if (isMobile) await controlPanel.click();
  else await controlPanel.dblclick();
  await expect(page.getByRole('heading', SCREEN_SAVER)).toBeVisible();
});
