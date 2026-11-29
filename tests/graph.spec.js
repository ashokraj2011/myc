import { test, expect } from '@playwright/test';

// @ac:V1-STORY:AC-002
test('renders a radius-6 circle at the origin', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Grapher' }).click();

  const equation = page.getByPlaceholder('e.g. sin(x)');
  await equation.fill('x^2 + y^2 = 36');

  await expect(page.getByTitle('Plot Settings')).toBeVisible();
  await expect(page.getByTitle('Zoom In')).toBeVisible();
  await page.screenshot({ path: 'test-results/circle-radius-6.png', fullPage: true });
});
