import { expect, test } from '@playwright/test';

// Reduced motion skips the boot screens, so these start on the desktop.
test.use({ reducedMotion: 'reduce' });

const BROWSER_TITLE = "Omer's Homepage — StarSurfer Navigator";

test.describe('desktop windows', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop layout only');

  test('the browser opens on the first screen where the design puts it', async ({ page }) => {
    await page.goto('/');
    const browser = page.getByRole('dialog', { name: BROWSER_TITLE });
    await expect(browser).toBeFocused();
    expect(await browser.boundingBox()).toEqual({ x: 270, y: 18, width: 1120, height: 790 });
  });

  test('open, drag by the title bar, and close a window', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Omer Mail', exact: true }).dblclick();
    const mail = page.getByRole('dialog', { name: 'New Message — Omer Mail' });
    await expect(mail).toBeVisible();
    expect(await mail.boundingBox()).toMatchObject({ x: 260, y: 90 });

    const title = mail.getByRole('heading', { name: 'New Message — Omer Mail' });
    const box = await title.boundingBox();
    if (!box) throw new Error('title bar not rendered');
    await page.mouse.move(box.x + 40, box.y + 10);
    await page.mouse.down();
    await page.mouse.move(box.x + 140, box.y + 60, { steps: 5 });
    await page.mouse.up();
    await expect.poll(async () => mail.boundingBox()).toMatchObject({ x: 360, y: 140 });

    await page.getByRole('button', { name: 'Close New Message — Omer Mail' }).click();
    await expect(mail).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Omer Mail', exact: true })).toBeFocused();
  });

  test('maximise fills the desktop above the taskbar, double-click restores', async ({ page }) => {
    await page.goto('/');
    const browser = page.getByRole('dialog', { name: BROWSER_TITLE });
    await page.getByRole('button', { name: `Maximize ${BROWSER_TITLE}` }).click();
    expect(await browser.boundingBox()).toEqual({ x: 0, y: 0, width: 1440, height: 860 });
    await browser.getByRole('heading', { name: BROWSER_TITLE }).dblclick();
    expect(await browser.boundingBox()).toEqual({ x: 270, y: 18, width: 1120, height: 790 });
  });
});

test.describe('phone windows', () => {
  test.skip(({ isMobile }) => !isMobile, 'phone layout only');

  test('one full-screen window at a time above the 52px taskbar', async ({ page }) => {
    await page.goto('/');
    const browser = page.getByRole('dialog', { name: BROWSER_TITLE });
    expect(await browser.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 792 });

    await page.getByRole('button', { name: 'Start' }).tap();
    await page.getByRole('menuitem', { name: 'Omer Mail' }).tap();
    const mail = page.getByRole('dialog', { name: 'New Message — Omer Mail' });
    expect(await mail.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 792 });
    await expect(browser).toBeHidden();

    await page.getByRole('button', { name: 'StarSurfer', exact: true }).last().tap();
    await expect(browser).toBeVisible();
    await expect(mail).toBeHidden();
  });
});
