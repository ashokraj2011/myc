import { describe, it, expect } from 'vitest';
import {
  calculateInternalRateOfReturn,
  calculateNetPresentValue,
  calculateTip,
  evaluateExpression,
  formatNumber,
  handleCoreFunction,
  isViewportContained,
} from '../utils/evaluator';

// Verifies WRK-1978:AC-003 and WRK-1978:AC-005: the restyle work must not
// change calculation semantics, expression evaluation, or number formatting.
// @ac:AC-003 @ac:AC-005
describe('evaluateExpression (calculation behavior regression)', () => {
  it('evaluates basic arithmetic unchanged', () => {
    expect(evaluateExpression('2 + 2')).toEqual({ result: '4', rawResult: 4, error: null });
    expect(evaluateExpression('10 - 4')).toEqual({ result: '6', rawResult: 6, error: null });
    expect(evaluateExpression('6 × 7')).toEqual({ result: '42', rawResult: 42, error: null });
    expect(evaluateExpression('9 ÷ 3')).toEqual({ result: '3', rawResult: 3, error: null });
  });

  it('handles empty expressions', () => {
    expect(evaluateExpression('')).toEqual({ result: '0', rawResult: 0, error: null });
    expect(evaluateExpression('   ')).toEqual({ result: '0', rawResult: 0, error: null });
  });

  it('evaluates percentages', () => {
    const res = evaluateExpression('50 + 10%');
    expect(res.error).toBeNull();
    expect(res.rawResult).toBeCloseTo(50.1);
  });

  it('evaluates factorials', () => {
    const res = evaluateExpression('5!');
    expect(res.result).toBe('120');
    expect(res.error).toBeNull();
  });

  it('applies degree-mode trig conversion', () => {
    const res = evaluateExpression('sin(90)', 'DEG');
    expect(res.rawResult).toBeCloseTo(1);
  });

  it('converts inverse trigonometric results to degrees', () => {
    expect(evaluateExpression('asin(1)', 'DEG').rawResult).toBeCloseTo(90);
    expect(evaluateExpression('acos(0)', 'DEG').rawResult).toBeCloseTo(90);
    expect(evaluateExpression('atan(1)', 'DEG').rawResult).toBeCloseTo(45);
  });

  it('applies radian-mode trig conversion (no deg wrapping)', () => {
    const res = evaluateExpression('sin(0)', 'RAD');
    expect(res.rawResult).toBeCloseTo(0);
  });

  it('supports constants pi and e', () => {
    expect(evaluateExpression('π').rawResult).toBeCloseTo(Math.PI);
    expect(evaluateExpression('e').rawResult).toBeCloseTo(Math.E);
  });

  it('reports a recoverable error for malformed expressions', () => {
    const res = evaluateExpression('5 +');
    expect(res.result).toBe('Error');
    expect(res.error).toBeTruthy();
  });

  it('reports a math error for divide-by-zero style overflow', () => {
    const res = evaluateExpression('1 / 0');
    expect(res.result).toBe('Error');
  });

  it('rejects negative tip percentages', () => {
    expect(calculateTip('100', '-10', '2')).toEqual({
      tipTotal: 0,
      grandTotal: 0,
      perPerson: 0,
    });
  });
});

describe('formatNumber (display formatting regression)', () => {
  it('adds thousands separators', () => {
    expect(formatNumber(1234567)).toBe('1,234,567');
  });

  // @ac:xy-story:AC-002
  it('invariant property (200 runs): core-function input preserves each expression', () => {
    let seed = 0x6d2b79f5;
    const samples = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🚀',
      ...Array.from({ length: 200 }, () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed % 20001 - 10000) / 100;
      }),
    ];
    const tokens = ['sin(', 'cos(', 'tan(', 'sqrt(', 'log(', 'abs(', '^2', '!', 'π', 'e', '(', ')'];
    for (const value of samples) {
      const expression = String(value);
      for (const token of tokens) {
        expect(handleCoreFunction(expression, token)).toBe(expression + token);
      }
    }
    expect(handleCoreFunction('2', null)).toBe('2');
  });

  // @ac:xy-story:AC-003
  it('invariant property (200 runs): formatting preserves raw values for later operations', () => {
    let seed = 0x6d2b79f5;
    const numbers = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      ...Array.from({ length: 200 }, () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed % 20001 - 10000) / 100;
      }),
    ];
    for (const value of numbers) {
      const evaluated = evaluateExpression(`${value} / 7`);
      const raw = evaluated.rawResult;
      const formatted = formatNumber(raw);
      const displayedValue = Number(formatted.replaceAll(',', ''));
      const laterResult = evaluateExpression(`${raw} + 0.00000000004`).rawResult;
      expect(Math.abs(displayedValue - raw)).toBeLessThanOrEqual(Math.max(1, Math.abs(raw)) * 1e-6);
      expect(evaluated.rawResult).toBe(raw);
      expect(laterResult).toBeCloseTo(raw + 0.00000000004, 8);
    }
  });

  // @ac:xy-story:AC-005
  it('invariant property (200 runs): zero denominators return recoverable errors', () => {
    let seed = 0x6d2b79f5;
    const samples = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🚀',
      ...Array.from({ length: 200 }, () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed % 20001 - 10000) / 100;
      }),
    ];
    for (const value of samples) {
      const evaluated = evaluateExpression(`${String(value)} / 0`);
      expect(evaluated.result).toBe('Error');
      expect(evaluated.error).toBeTruthy();
    }
  });

  // @ac:xy-story:REQ-003
  it('invariant property (200 runs): supported function keys preserve valid input', () => {
    let seed = 0x6d2b79f5;
    const samples = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🚀',
      ...Array.from({ length: 200 }, () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed % 20001 - 10000) / 100;
      }),
    ];
    const tokens = ['sin(', 'cos(', 'tan(', 'sqrt(', 'log(', 'abs(', '^2', '!', 'π', 'e'];
    for (const value of samples) {
      for (const token of tokens) {
        const result = handleCoreFunction(String(value), token);
        expect(result.startsWith(String(value))).toBe(true);
        expect(result.endsWith(token)).toBe(true);
      }
    }
  });

  // @ac:xy-story:REQ-005
  it('invariant property (200 runs): invalid and non-finite inputs remain recoverable errors', () => {
    let seed = 0x6d2b79f5;
    const samples = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🚀',
      ...Array.from({ length: 200 }, () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed % 20001 - 10000) / 100;
      }),
    ];
    const invalidExpressions = ['', '🚀', 'x', '1 +', '1e1000', ...samples.map(String)];
    for (const expression of invalidExpressions) {
      const evaluated = evaluateExpression(`${expression} / 0`);
      expect(evaluated.result).toBe('Error');
      expect(evaluated.error).toBeTruthy();
    }
  });

  // @ac:xy-story:REQ-006
  it('identifies contained layouts for generated viewport and content widths', () => {
    const widths = [0, 1, 320, 375, 768, 1024, 1920, ...Array.from({ length: 60 }, (_, i) => 280 + i * 20)];
    for (const viewportWidth of widths) {
      expect(isViewportContained(viewportWidth, viewportWidth)).toBe(true);
      expect(isViewportContained(viewportWidth, viewportWidth + 1)).toBe(false);
      expect(isViewportContained(viewportWidth, -1)).toBe(false);
    }
    expect(isViewportContained(NaN, 0)).toBe(false);
  });

  it('fixes floating point precision artifacts', () => {
    expect(formatNumber(0.1 + 0.2)).toBe('0.3');
  });

  it('returns Error for NaN input', () => {
    expect(formatNumber(NaN)).toBe('Error');
  });

  it('switches to exponential notation for very large numbers', () => {
    expect(formatNumber(1e13)).toContain('e+');
  });

  // @ac:xy-story:REQ-003
  it('rejects invalid financial boundaries before iterating', () => {
    expect(calculateNetPresentValue(-100, [100, 50])).toBeNull();
    expect(calculateInternalRateOfReturn([])).toBeNull();
  });
});
