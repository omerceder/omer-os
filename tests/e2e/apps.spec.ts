import { expect, test } from '@playwright/test';
import { openWithRun } from './helpers';

test.use({ reducedMotion: 'reduce' });

test('Omer Mail checks the form, then sends', async ({ page }) => {
  // Never reach the real Formspree from tests.
  await page.route('https://formspree.io/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }),
  );
  await page.goto('/');
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('menuitem', { name: 'Omer Mail' }).first().click();
  const mail = page.getByRole('dialog', { name: 'New Message — Omer Mail' });

  await mail.getByRole('button', { name: 'Send' }).click();
  await expect(mail.getByLabel('From:')).toBeFocused();

  await mail.getByLabel('From:').fill('dana@example.com');
  await mail.getByRole('textbox', { name: 'Message' }).fill('Hello from the tests');
  await mail.getByRole('button', { name: 'Send' }).click();
  // Without VITE_FORMSPREE_FORM_ID Mail hands the message to the mail app; both are valid ends.
  await expect(
    mail.getByText(/Message sent!|Your e-mail app should open with this message\./),
  ).toBeVisible();
});

test('the Run dialog sends unknown addresses to the blue screen', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('menuitem', { name: /Run/ }).click();
  await page.getByRole('dialog', { name: 'Run' }).getByRole('button', { name: 'OK' }).click();
  await expect(page).toHaveURL(/\/404$/);
});

test('Omer Mail is addressed to Omer', async ({ page }) => {
  await page.goto('/');
  await openWithRun(page, 'mail');
  await expect(page.getByRole('dialog', { name: /Omer Mail/ })).toContainText(
    'omerceder@gmail.com',
  );
});

test('Minesweeper keeps its own size on a phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout only');
  await page.goto('/');
  await openWithRun(page, 'minesweeper');
  const box = await page.getByRole('dialog', { name: 'Minesweeper' }).boundingBox();
  expect(box).toEqual({ x: 72, y: 24, width: 246, height: 336 });
});
