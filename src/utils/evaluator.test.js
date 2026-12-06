import { describe, it, expect } from 'vitest';
import {
  appendDisplayInput,
  calculateTip,
  evaluateExpression,
  formatNumber,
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

  // @ac:CALC-3:AC-001 @ac:CALC-3:REQ-003 @ac:CALC-3:REQ-004
  describe('calculator input invariants', () => {
    it('rejects invalid calculations without returning numeric answers', () => {
      const invalidExpressions = [
        '1 / 0',
        'sqrt(-1)',
        '5 +',
        'sqrt(',
        '1 +',
      ];

      for (const expression of invalidExpressions) {
        const result = evaluateExpression(expression);
        expect(result.result).toBe('Error');
        expect(result.rawResult).not.toEqual(expect.any(Number));
      }
    });

    it('keeps each operand within the ten-digit display limit', () => {
      const samples = [0, -0, 1, -1, Number.MAX_SAFE_INTEGER, '', '１２', 'abc'];

      for (let run = 0; run < 200; run += 1) {
        const sample = samples[run % samples.length];
        const input = typeof sample === 'number' ? String(sample) : sample;
        const expression = `${'1'.repeat(10)} + `;
        expect(appendDisplayInput(expression, input)).toBe(expression + input);
        expect(appendDisplayInput('1'.repeat(10), String(run % 10))).toBe(
          '1'.repeat(10)
        );
      }
    });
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
});
