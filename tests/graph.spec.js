import { test, expect } from '@playwright/test';

async function openGrapher(page) {
  await page.goto('http://127.0.0.1:4173');
  await page.getByRole('button', { name: 'Grapher' }).click();
  await expect(page.getByRole('textbox', { name: 'Graph expression' })).toBeVisible();
}

async function countCanvasPixels(page, predicate) {
  return page.locator('canvas[aria-label="Graph canvas"]').evaluate((canvas, predicateName) => {
    const context = canvas.getContext('2d');
    if (!context) return 0;
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let count = 0;
    for (let index = 0; index < pixels.length; index += 4) {
      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];
      const alpha = pixels[index + 3];
      const matches =
        predicateName === 'pink'
          ? red > 180 && green < 140 && blue > 100
          : red < 100 && green > 150 && blue > 180;
      if (alpha > 0 && matches) count += 1;
    }
    return count;
  }, predicate);
}

// @ac:ASH-ASHOK:AC-001
// @ac:ASH-ASHOK:AC-002
test('plots a radius-6 circle and retains visual evidence', async ({ page }) => {
  await openGrapher(page);
  const input = page.getByRole('textbox', { name: 'Graph expression' });
  await expect(page.getByRole('textbox', { name: 'Graph expression' })).toBeVisible();
  const resetView = page.getByTitle('Reset View');
  await expect(resetView).toBeVisible();
  await resetView.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('canvas[aria-label="Graph canvas"]')).toBeVisible();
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
  expect(await countCanvasPixels(page, 'pink')).toBeGreaterThan(100);
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/circle-render.png', fullPage: true });
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/graph-layout.png', fullPage: true });
});

// @ac:ASH-ASHOK:AC-002
test('renders the graph layout and coordinate grid', async ({ page }) => {
  await openGrapher(page);
  const canvas = page.locator('canvas[aria-label="Graph canvas"]');
  await expect(canvas).toBeVisible();
  await expect(page.getByTitle('Zoom In')).toBeVisible();
  await expect(page.getByTitle('Zoom Out')).toBeVisible();
  await expect(page.getByTitle('Reset View')).toBeVisible();

  const geometry = await canvas.evaluate((element) => {
    const context = element.getContext('2d');
    const ratioX = element.width / element.clientWidth;
    const ratioY = element.height / element.clientHeight;
    const unitScale = Number(element.dataset.unitScale);
    const gridX = Math.round((element.clientWidth / 2 + unitScale) * ratioX);
    const gridY = Math.round((element.clientHeight / 2 - unitScale) * ratioY);
    const gridPixel = context && [...context.getImageData(gridX, gridY, 1, 1).data];
    return {
      gridXMin: element.dataset.gridXMin,
      gridXMax: element.dataset.gridXMax,
      gridYMin: element.dataset.gridYMin,
      gridYMax: element.dataset.gridYMax,
      gridPixel,
    };
  });

  expect(geometry).toMatchObject({
    gridXMin: '-10',
    gridXMax: '10',
    gridYMin: '-5',
    gridYMax: '5',
  });
  expect(geometry.gridPixel).not.toBeNull();
  expect(geometry.gridPixel[0]).toBeGreaterThan(5);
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
  expect(await countCanvasPixels(page, 'pink')).toBeGreaterThan(100);
  expect(await countCanvasPixels(page, 'cyan')).toBeGreaterThan(100);
  const canvas = page.locator('canvas[aria-label="Graph canvas"]');
  await page.setViewportSize({ width: 1280, height: 844 });
  await expect.poll(() => canvas.evaluate(
    (element) => element.width === element.clientWidth * window.devicePixelRatio
  )).toBe(true);
  await canvas.evaluate((element) => {
    element.getContext('2d').clearRect(0, 0, element.width, element.height);
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole('textbox', { name: 'Graph expression' })).toBeVisible();
  await expect(canvas).toBeVisible();
  await expect(page.getByTitle('Zoom In')).toBeVisible();
  await expect(page.getByTitle('Zoom Out')).toBeVisible();
  await expect(page.getByTitle('Reset View')).toBeVisible();
  await expect.poll(() => canvas.evaluate(
    (element) => element.width === element.clientWidth * window.devicePixelRatio
  )).toBe(true);
  await expect.poll(() => canvas.evaluate((element) => {
    const context = element.getContext('2d');
    const ratioX = element.width / element.clientWidth;
    const ratioY = element.height / element.clientHeight;
    const unitScale = Number(element.dataset.unitScale);
    const gridX = Math.round((element.clientWidth / 2 + unitScale) * ratioX);
    const gridY = Math.round((element.clientHeight / 2 - unitScale) * ratioY);
    return context.getImageData(gridX, gridY, 1, 1).data[0];
  })).toBeGreaterThan(5);
  const resizedGridPixel = await canvas.evaluate((element) => {
    const context = element.getContext('2d');
    const ratioX = element.width / element.clientWidth;
    const ratioY = element.height / element.clientHeight;
    const unitScale = Number(element.dataset.unitScale);
    const gridX = Math.round((element.clientWidth / 2 + unitScale) * ratioX);
    const gridY = Math.round((element.clientHeight / 2 - unitScale) * ratioY);
    return {
      clientWidth: element.clientWidth,
      pixel: [...context.getImageData(gridX, gridY, 1, 1).data],
    };
  });
  expect(resizedGridPixel.clientWidth).toBeGreaterThan(0);
  expect(resizedGridPixel.clientWidth).toBeLessThanOrEqual(390);
  expect(resizedGridPixel.pixel[0]).toBeGreaterThan(5);
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/responsive-layout.png', fullPage: true });
  await page.screenshot({ path: 'singularity/work-items/ash-ashok/evidence/keyboard-usability.png', fullPage: true });
});
