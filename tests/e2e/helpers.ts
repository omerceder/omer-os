import { expect, type Page } from '@playwright/test';

/** Opens a program through Start › Run, the quickest route to any app. */
export async function openWithRun(page: Page, program: string): Promise<void> {
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('menuitem', { name: /Run/ }).click();
  const input = page.getByRole('dialog', { name: 'Run' }).getByLabel('Open:');
  await input.fill(program);
  await input.press('Enter');
  await expect(page.getByText('Loading…')).toHaveCount(0);
}
