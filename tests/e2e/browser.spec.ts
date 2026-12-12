import { expect, test, type Page } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

function browserWindow(page: Page) {
  return page.getByRole('dialog', { name: /StarSurfer Navigator$/ });
}

test('a case study opens from the homepage, and Back returns to the projects', async ({ page }) => {
  await page.goto('/');
  const browser = browserWindow(page);
  const back = browser.getByRole('button', { name: 'Back' });
  await expect(back).toBeDisabled();

  await browser.getByRole('link', { name: 'Case study »' }).click();
  await expect(page).toHaveURL(/\/projects\/omer-os$/);
  await expect(
    browser.getByRole('heading', { level: 1, name: 'Omer OS (this site)' }),
  ).toBeVisible();
  await expect(browser.getByLabel('Location:')).toHaveValue(
    'http://home.omer-os.local/~omer/projects/omer-os.html',
  );
  await expect(
    page.getByRole('dialog', { name: 'Omer OS (this site) — StarSurfer Navigator' }),
  ).toBeVisible();

  await back.click();
  await expect(page).toHaveURL(/\/$/);
  await expect(browser.getByRole('heading', { name: 'My Projects' })).toBeInViewport();
  await expect(browser.getByRole('button', { name: 'Forward' })).toBeEnabled();
});

test('bookmarks scroll the page, not the desktop', async ({ page }) => {
  await page.goto('/');
  const browser = browserWindow(page);
  await browser
    .getByRole('navigation', { name: 'Bookmarks' })
    .getByRole('link', { name: 'Cool links' })
    .click();
  await expect(browser.getByRole('heading', { name: 'Cool Links' })).toBeInViewport();
  expect(await page.evaluate(() => document.scrollingElement?.scrollTop)).toBe(0);
});

test('typing an unknown address in the Location bar shows the blue screen', async ({ page }) => {
  await page.goto('/');
  const location = browserWindow(page).getByLabel('Location:');
  await location.fill('http://home.omer-os.local/~omer/secret.html');
  await location.press('Enter');
  await expect(page.getByRole('heading', { name: 'OMER OS' })).toBeVisible();
});

test('the webring leads to the blue screen', async ({ page }) => {
  await page.goto('/');
  await browserWindow(page).getByRole('link', { name: 'Random' }).click();
  await expect(page.getByRole('heading', { name: 'OMER OS' })).toBeVisible();
});
