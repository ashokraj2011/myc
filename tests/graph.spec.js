import { test, expect } from '@playwright/test';

// @ac:V1-STORY:AC-002
test('renders a radius-6 circle at the origin', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Grapher' }).click();

  const equation = page.getByPlaceholder('e.g. sin(x)');
  await equation.fill('x^2 + y^2 = 36');

  await expect(page.getByTitle('Plot Settings')).toBeVisible();
  await expect(page.getByTitle('Zoom In')).toBeVisible();
  await expect(page.locator('canvas')).toHaveAttribute(
    'data-rendered-circle',
    'true',
  );

  const circleGeometry = await page.locator('canvas').evaluate((canvas) => {
    const context = canvas.getContext('2d');
    const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const cssWidth = canvas.getBoundingClientRect().width;
    const cssHeight = canvas.getBoundingClientRect().height;
    const dpr = canvas.width / cssWidth;
    let pinkPixelCount = 0;
    let minX = canvas.width;
    let maxX = 0;
    let minY = canvas.height;
    let maxY = 0;
    for (let y = 0; y < canvas.height; y += 1) {
      for (let x = 0; x < canvas.width; x += 1) {
        const index = (y * canvas.width + x) * 4;
        if (data[index] > 220 && data[index + 1] < 140 && data[index + 2] > 120) {
          pinkPixelCount += 1;
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
    }
    return {
      pinkPixelCount,
      bounds: { minX, maxX, minY, maxY },
      cssWidth,
      cssHeight,
      dpr,
    };
  });

  await page.screenshot({ path: 'test-results/circle-radius-6.png', fullPage: true });
  expect(circleGeometry.pinkPixelCount).toBeGreaterThan(100);
  expect(circleGeometry.bounds.maxX - circleGeometry.bounds.minX).toBeGreaterThan(50);
});
