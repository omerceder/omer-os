import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

// These tests open every app against the preview server, which sends the live site's CSP:
// any violation (an inline style, an unlisted host) fails the test.
let cspViolations: string[] = [];
test.beforeEach(({ page }) => {
  cspViolations = [];
  page.on('console', (message) => {
    if (message.type() === 'error' && message.text().includes('Content Security Policy')) {
      cspViolations.push(message.text());
    }
  });
});
test.afterEach(() => {
  expect(cspViolations).toEqual([]);
});

const PROGRAMS = [
  'mail',
  'resume',
  'my computer',
  'about',
  'recycle bin',
  'minesweeper',
  'paint',
] as const;

async function openWithRun(page: Page, program: string): Promise<void> {
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('menuitem', { name: /Run/ }).click();
  const input = page.getByRole('dialog', { name: 'Run' }).getByLabel('Open:');
  await input.fill(program);
  await input.press('Enter');
  await expect(page.getByText('Loading…')).toHaveCount(0);
}

async function expectNoViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
    .analyze();
  const summary = results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help} → ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
  );
  expect(summary).toEqual([]);
}

test('the first screen has no accessibility violations', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('dialog', { name: /StarSurfer Navigator$/ })).toBeVisible();
  await expectNoViolations(page);
});

test('a case study has no accessibility violations', async ({ page }) => {
  await page.goto('/projects/omer-os');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expectNoViolations(page);
});

test('the blue screen has no accessibility violations', async ({ page }) => {
  await page.goto('/no-such-page');
  await expectNoViolations(page);
});

for (const program of PROGRAMS) {
  test(`${program} has no accessibility violations`, async ({ page }) => {
    await page.goto('/');
    await openWithRun(page, program);
    await expectNoViolations(page);
  });
}

test('the open Start menu has no accessibility violations', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('menuitem', { name: 'Programs' }).click();
  await expectNoViolations(page);
});

test('Skip to content is the first tab stop and lands on the page heading', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'keyboard flow');
  await page.goto('/');
  await expect(page.getByRole('dialog', { name: /StarSurfer Navigator$/ })).toBeFocused();
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});
