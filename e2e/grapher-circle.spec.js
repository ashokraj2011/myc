import { test, expect } from '@playwright/test';

// @ac:GEMINI-CHANGE:AC-001
// @ac:GEMINI-CHANGE:AC-002
test('public visitor plots x^2 + y^2 = 36 as an origin-centered radius-6 circle', async ({ page }) => {
  await page.goto('/');

  // Switch to Grapher mode without any sign-in step
  await page.getByRole('button', { name: 'Grapher' }).click();

  await expect(page.getByTestId('function-grapher')).toBeVisible();
  await expect(page.getByText(/Expressions \(0\/10/i)).toBeVisible();

  // Enter the origin-centered radius-6 circle equation
  const input = page.getByLabel('Expression input');
  await input.fill('x^2 + y^2 = 36');
  await page.getByRole('button', { name: /Plot/i }).click();

  await expect(page.getByText(/Expressions \(1\/10/i)).toBeVisible();
  await expect(page.getByRole('list', { name: /Plotted expressions/i })).toContainText('x^2 + y^2 = 36');

  const canvas = page.getByTestId('grapher-canvas');
  await expect(canvas).toBeVisible();

  // Verify actual rendered canvas pixels form an unclipped circle centered at (0, 0) with radius 6
  const geometry = await canvas.evaluate((el) => {
    const ctx = el.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = el.clientWidth;
    const height = el.clientHeight;
    const scale = Number(el.dataset.scale);
    const centerX = width / 2;
    const centerY = height / 2;
    const radiusPx = 6 * scale;

    const hasCurvePixelNear = (cx, cy, tol = 5) => {
      const startX = Math.max(0, Math.floor((cx - tol) * dpr));
      const endX = Math.min(el.width - 1, Math.ceil((cx + tol) * dpr));
      const startY = Math.max(0, Math.floor((cy - tol) * dpr));
      const endY = Math.min(el.height - 1, Math.ceil((cy + tol) * dpr));

      for (let py = startY; py <= endY; py++) {
        for (let px = startX; px <= endX; px++) {
          const [r, g, b] = ctx.getImageData(px, py, 1, 1).data;
          // Curve color is #ec4899 (236, 72, 153)
          if (r > 170 && g < 130 && b > 100) {
            return true;
          }
        }
      }
      return false;
    };

    const diag = radiusPx / Math.SQRT2;
    return {
      width,
      height,
      radiusPx,
      fitsInside:
        centerX - radiusPx > 0 &&
        centerX + radiusPx < width &&
        centerY - radiusPx > 0 &&
        centerY + radiusPx < height,
      right: hasCurvePixelNear(centerX + radiusPx, centerY),
      left: hasCurvePixelNear(centerX - radiusPx, centerY),
      top: hasCurvePixelNear(centerX, centerY - radiusPx),
      bottom: hasCurvePixelNear(centerX, centerY + radiusPx),
      diagNE: hasCurvePixelNear(centerX + diag, centerY - diag),
      diagNW: hasCurvePixelNear(centerX - diag, centerY - diag),
      diagSE: hasCurvePixelNear(centerX + diag, centerY + diag),
      diagSW: hasCurvePixelNear(centerX - diag, centerY + diag),
      originHasCurve: hasCurvePixelNear(centerX, centerY, 2),
    };
  });

  expect(geometry.fitsInside).toBe(true);
  expect(geometry.right).toBe(true);
  expect(geometry.left).toBe(true);
  expect(geometry.top).toBe(true);
  expect(geometry.bottom).toBe(true);
  expect(geometry.diagNE).toBe(true);
  expect(geometry.diagNW).toBe(true);
  expect(geometry.diagSE).toBe(true);
  expect(geometry.diagSW).toBe(true);
  expect(geometry.originHasCurve).toBe(false);

  // Capture screenshot under runner output for visual verification evidence
  await page.getByTestId('function-grapher').screenshot({
    path: 'test-results/circle-radius-6.png',
  });
});
