import { test, expect } from '@playwright/test';

// @ac:OPT-STORY:REQ-001
// @ac:OPT-STORY:AC-001
test(
  'converts displayed two to binary',
  { tag: ['@ac:OPT-STORY:REQ-001', '@ac:OPT-STORY:AC-001'] },
  async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '2', exact: true }).click();
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Binary', exact: true }).click();
    await expect(page.locator('.calculator-display div.font-mono').last()).toHaveText('10');
  }
);
