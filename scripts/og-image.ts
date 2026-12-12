/**
 * Renders public/og-image.png (1200×630), the picture link previews show: the first screen,
 * boot skipped, clock frozen. Usage: start `npm run dev`, then `npm run og [base-url]`.
 */
import { chromium } from '@playwright/test';

const baseUrl = process.argv[2] ?? 'http://localhost:5173';
const browser = await chromium.launch();
// 1440×756 is the 1200×630 shape at the design's desktop width; scaled down to 1200×630.
const context = await browser.newContext({
  viewport: { width: 1440, height: 756 },
  deviceScaleFactor: 1200 / 1440,
  reducedMotion: 'reduce',
});
const page = await context.newPage();
await page.clock.setFixedTime(new Date('2026-12-10T06:14:00'));
await page.goto(baseUrl);
await page.getByRole('dialog', { name: /StarSurfer Navigator$/ }).waitFor();
await page.evaluate(async () => document.fonts.ready);
await page.screenshot({ path: 'public/og-image.png', animations: 'disabled', caret: 'hide' });
await browser.close();
process.stdout.write('Wrote public/og-image.png\n');
