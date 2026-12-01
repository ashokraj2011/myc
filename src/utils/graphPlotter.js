import * as math from 'mathjs';

export const MAX_EXPRESSIONS = 10;
export const MAX_EXPRESSION_LENGTH = 500;

export const PLOT_COLORS = [
  '#ec4899',
  '#38bdf8',
  '#34d399',
  '#f59e0b',
  '#a78bfa',
  '#fb7185',
  '#22d3ee',
  '#a3e635',
  '#f97316',
  '#e879f9',
];

function testEvaluate(fn, scope) {
  try {
    fn(scope);
    return true;
  } catch {
    return false;
  }
}

// @clause:GEMINI-CHANGE:REQ-001 Validates and compiles explicit f(x) and implicit LHS = RHS 2D Cartesian expressions
// @clause:GEMINI-CHANGE:REQ-002 Compiles implicit equations such as x^2 + y^2 = 36 into F(x, y) = LHS - RHS
// @clause:GEMINI-CHANGE:REQ-003 Rejects empty, >500-char, >10th, or invalid expressions before state mutation
/**
 * Validates an expression against length/count bounds and compiles it with mathjs.
 * @param {string} rawInput - Raw expression text entered by the user.
 * @param {number} existingCount - Number of expressions currently plotted.
 * @returns {{ ok: boolean, error?: string, kind?: 'explicit'|'implicit', raw?: string, evaluateX?: Function, evaluateXY?: Function }}
 */
export function validateAndCompileExpression(rawInput, existingCount = 0) {
  if (typeof rawInput !== 'string' || rawInput.trim().length === 0) {
    return { ok: false, error: 'Please enter a valid 2D Cartesian expression.' };
  }

  if (rawInput.length > MAX_EXPRESSION_LENGTH) {
    return {
      ok: false,
      error: `Expression exceeds the ${MAX_EXPRESSION_LENGTH}-character limit.`,
    };
  }

  if (existingCount >= MAX_EXPRESSIONS) {
    return {
      ok: false,
      error: `Maximum of ${MAX_EXPRESSIONS} expressions reached.`,
    };
  }

  const trimmed = rawInput.trim();
  const parts = trimmed.split('=');

  if (parts.length > 2) {
    return { ok: false, error: 'Invalid equation syntax.' };
  }

  try {
    if (parts.length === 2) {
      const lhs = parts[0].trim();
      const rhs = parts[1].trim();
      if (!lhs || !rhs) {
        return { ok: false, error: 'Invalid equation syntax.' };
      }

      if (lhs === 'y') {
        const rhsCompiled = math.compile(rhs);
        const fn = (x) => rhsCompiled.evaluate({ x });
        if (!testEvaluate(() => fn(1))) {
          return { ok: false, error: 'Invalid function syntax or undefined symbol.' };
        }
        return { ok: true, kind: 'explicit', raw: trimmed, evaluateX: fn };
      }

      const lhsCompiled = math.compile(lhs);
      const rhsCompiled = math.compile(rhs);
      const fnXY = (x, y) =>
        lhsCompiled.evaluate({ x, y }) - rhsCompiled.evaluate({ x, y });

      if (!testEvaluate(() => fnXY(1, 1))) {
        return { ok: false, error: 'Invalid equation syntax or undefined symbol.' };
      }
      return { ok: true, kind: 'implicit', raw: trimmed, evaluateXY: fnXY };
    }

    const compiled = math.compile(trimmed);
    const fn = (x) => compiled.evaluate({ x });
    if (!testEvaluate(() => fn(1))) {
      return { ok: false, error: 'Invalid function syntax or undefined symbol.' };
    }
    return { ok: true, kind: 'explicit', raw: trimmed, evaluateX: fn };
  } catch {
    return { ok: false, error: 'Invalid function syntax.' };
  }
}

function interpolateZero(p1, p2, v1, v2) {
  const denom = v1 - v2;
  if (Math.abs(denom) < 1e-12) {
    return (p1 + p2) * 0.5;
  }
  const t = v1 / denom;
  return p1 + t * (p2 - p1);
}

// @clause:GEMINI-CHANGE:REQ-001 Extracts zero-crossing contour segments for implicit 2D Cartesian equations
// @clause:GEMINI-CHANGE:REQ-002 Produces pixel-interpolated circle segments for x^2 + y^2 = 36 around origin (0, 0)
/**
 * Extracts marching-squares line segments where F(x, y) = 0 across the canvas viewport.
 * @param {(x: number, y: number) => number} evaluateXY - Implicit function F(x, y).
 * @param {{ width: number, height: number, centerX: number, centerY: number, scale: number }} viewport - Canvas viewport metrics.
 * @param {number} [stepPx=3] - Grid sampling step in CSS pixels.
 * @returns {Array<[number, number, number, number]>} Array of [x1, y1, x2, y2] canvas segments.
 */
export function extractImplicitSegments(evaluateXY, viewport, stepPx = 3) {
  const { width, height, centerX, centerY, scale } = viewport;
  const cols = Math.ceil(width / stepPx) + 1;
  const rows = Math.ceil(height / stepPx) + 1;

  const values = new Float64Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    const py = r * stepPx;
    const y = (centerY - py) / scale;
    for (let c = 0; c < cols; c++) {
      const px = c * stepPx;
      const x = (px - centerX) / scale;
      let val = NaN;
      try {
        const res = evaluateXY(x, y);
        if (typeof res === 'number' && Number.isFinite(res)) {
          val = res;
        }
      } catch {
        val = NaN;
      }
      values[r * cols + c] = val;
    }
  }

  const segments = [];
  for (let r = 0; r < rows - 1; r++) {
    const py0 = r * stepPx;
    const py1 = (r + 1) * stepPx;
    for (let c = 0; c < cols - 1; c++) {
      const px0 = c * stepPx;
      const px1 = (c + 1) * stepPx;

      const vTL = values[r * cols + c];
      const vTR = values[r * cols + (c + 1)];
      const vBR = values[(r + 1) * cols + (c + 1)];
      const vBL = values[(r + 1) * cols + c];

      if (
        !Number.isFinite(vTL) ||
        !Number.isFinite(vTR) ||
        !Number.isFinite(vBR) ||
        !Number.isFinite(vBL)
      ) {
        continue;
      }

      const crossings = [];
      if ((vTL > 0) !== (vTR > 0) || vTL === 0 || vTR === 0) {
        crossings.push([interpolateZero(px0, px1, vTL, vTR), py0]);
      }
      if ((vTR > 0) !== (vBR > 0) || vTR === 0 || vBR === 0) {
        crossings.push([px1, interpolateZero(py0, py1, vTR, vBR)]);
      }
      if ((vBR > 0) !== (vBL > 0) || vBR === 0 || vBL === 0) {
        crossings.push([interpolateZero(px1, px0, vBR, vBL), py1]);
      }
      if ((vBL > 0) !== (vTL > 0) || vBL === 0 || vTL === 0) {
        crossings.push([px0, interpolateZero(py1, py0, vBL, vTL)]);
      }

      if (crossings.length >= 2) {
        segments.push([
          crossings[0][0],
          crossings[0][1],
          crossings[1][0],
          crossings[1][1],
        ]);
        if (crossings.length === 4) {
          segments.push([
            crossings[2][0],
            crossings[2][1],
            crossings[3][0],
            crossings[3][1],
          ]);
        }
      }
    }
  }

  return segments;
}
