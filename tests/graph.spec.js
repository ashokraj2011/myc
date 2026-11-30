import { test, expect } from '@playwright/test';

async function openGrapher(page) {
  await page.goto('http://127.0.0.1:4173');
  await page.getByRole('button', { name: 'Grapher' }).click();
  await expect(page.getByRole('textbox', { name: 'Graph expression' })).toBeVisible();
}

// @ac:ASH-ASHOK:AC-001
test('plots a radius-6 circle and retains visual evidence', async ({ page }) => {
  await openGrapher(page);
  const input = page.getByRole('textbox', { name: 'Graph expression' });
  await input.fill('x^2 + y^2 = 36');
  await input.press('Enter');
  await expect(page.getByLabel('Plotted expressions')).toContainText('x^2 + y^2 = 36');
  const geometry = await page.locator('canvas[aria-label="Graph canvas"]').evaluate((canvas) => ({
    gridXMin: canvas.dataset.gridXMin,
    gridXMax: canvas.dataset.gridXMax,
    gridYMin: canvas.dataset.gridYMin,
    gridYMax: canvas.dataset.gridYMax,
    equalAxisScale: canvas.dataset.equalAxisScale,
    circleCenter: canvas.dataset.circleCenter,
    circleRadius: canvas.dataset.circleRadius,
  }));
  expect(geometry).toEqual(expect.objectContaining({
    gridXMin: '-10',
    gridXMax: '10',
    gridYMin: '-5',
    gridYMax: '5',
    equalAxisScale: 'true',
    circleCenter: '0,0',
    circleRadius: '6',
  }));
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/circle-render.png', fullPage: true });
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/graph-layout.png', fullPage: true });
});

// @ac:ASH-ASHOK:AC-005
test('plots linear and quadratic expressions and retains viewport evidence', async ({ page }) => {
  await openGrapher(page);
  const input = page.getByRole('textbox', { name: 'Graph expression' });
  await input.fill('y = x');
  await input.press('Enter');
  await input.fill('y = x^2');
  await input.press('Enter');
  await expect(page.getByLabel('Plotted expressions')).toContainText('y = x');
  await expect(page.getByLabel('Plotted expressions')).toContainText('y = x^2');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole('textbox', { name: 'Graph expression' })).toBeVisible();
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/responsive-layout.png', fullPage: true });
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/keyboard-usability.png', fullPage: true });
});
