import { describe, it, expect, test } from 'vitest';
import { calculateTip, evaluateExpression, formatNumber } from '../utils/evaluator';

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

const base5ToDecimal = (token) => {
  const [integerPart, fractionalPart = ''] = token.split('.');
  const integer = Number.parseInt(integerPart || '0', 5);
  const fraction = [...fractionalPart].reduce(
    (sum, digit, index) => sum + Number.parseInt(digit, 5) / 5 ** (index + 1),
    0
  );
  return integer + fraction;
};

describe('evaluateExpression (base-5 mode)', () => {
  // @ac:BASE-6:AC-001
  it('interprets base-5 tokens and formats arithmetic results in base 5', () => {
    expect(evaluateExpression('10 + 1', 'DEG', 5)).toEqual({
      result: '11',
      rawResult: 6,
      error: null,
    });
  });

  // @ac:BASE-6:AC-001
  it('rounds repeating fractions to 10 digits and trims trailing zeros', () => {
    expect(evaluateExpression('2 / 3', 'DEG', 5).result).toBe('0.3131313132');
    expect(evaluateExpression('1.1 - 1', 'DEG', 5).result).toBe('0.1');
  });

  // @ac:BASE-6:AC-001
  it('rejects digits that are not valid in base 5', () => {
    expect(evaluateExpression('15 + 1', 'DEG', 5)).toEqual({
      result: 'Error',
      rawResult: null,
      error: 'Invalid digit for base 5',
    });
  });

  // @ac:BASE-6:AC-001
  it('keeps the empty-expression early return in base 5', () => {
    expect(evaluateExpression('', 'DEG', 5)).toEqual({
      result: '0',
      rawResult: 0,
      error: null,
    });
  });

  // @ac:BASE-6:AC-001
  test('reference-oracle property across 200 seeded base-5 inputs', () => {
    for (let index = 0; index < 200; index += 1) {
      const integer = ((index * 37) % 15625).toString(5);
      const fraction = ((index * 17) % 125).toString(5).padStart(3, '0');
      const token = integer + '.' + fraction;
      const result = evaluateExpression(`${token} + 1`, 'DEG', 5);

      expect(result.error).toBeNull();
      expect(result.rawResult).toBeCloseTo(base5ToDecimal(token) + 1, 10);
      expect(base5ToDecimal(result.result)).toBeCloseTo(result.rawResult, 6);
      expect(result.result).toMatch(/^-?[0-4]+(?:\.[0-4]{1,10})?$/);
      expect(result.result).not.toMatch(/\.\d*0$/);
    }
  });
});

describe('formatNumber (display formatting regression)', () => {
  it('adds thousands separators', () => {
    expect(formatNumber(1234567)).toBe('1,234,567');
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
