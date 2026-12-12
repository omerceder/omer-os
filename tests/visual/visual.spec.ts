import { expect, test } from '@playwright/test';
import { CLOCK_TIME, SCREENS } from './screens';

/**
 * Visual regression: every approved screen, frozen. A change that alters one fails here until
 * the new look is approved with `npm run test:visual:update`. The screensaver is left out
 * because its stars move on every run.
 */
for (const screen of SCREENS) {
  test(`${screen.name} is unchanged`, async ({ page }) => {
    await page.clock.setFixedTime(screen.time ?? CLOCK_TIME);
    await page.setViewportSize(screen.viewport);
    await page.goto(screen.path);
    // Apps are lazy chunks: wait until every window has swapped its "Loading…" for content.
    await expect(page.getByText('Loading…')).toHaveCount(0);
    await page.evaluate(async () => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${screen.name}.png`, {
      fullPage: false,
      animations: 'disabled',
      caret: 'hide',
    });
  });
}
