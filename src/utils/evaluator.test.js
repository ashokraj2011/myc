import { describe, it, expect } from 'vitest';
import {
  calculateAmortization,
  calculateBondPrice,
  calculateBreakEven,
  calculateDateDifference,
  calculateDepreciation,
  calculateIRR,
  calculateNPV,
  calculateStatistics,
  calculateTip,
  evaluateExpression,
  formatNumber,
  solveTVM,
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

describe('scientific controls property', () => {
  // @ac:BS-CALC:REQ-003
  it('metamorphic property: sqrt(x)^2 round-trips seeded inputs and boundaries', () => {
    let seed = 0x5eed1234;
    const next = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed;
    };
    const boundaries = [
      { input: 0, expected: 0 },
      { input: -0, expected: 0 },
      { input: 1, expected: 1 },
      { input: -1, expectedResult: '-1' },
      { input: Number.MAX_SAFE_INTEGER, expected: Number.MAX_SAFE_INTEGER },
      { input: '', expression: 'sqrt()^2', expectedError: true },
      { input: 'π', expected: Math.PI },
      { input: '測試', expression: 'sqrt(測試)^2', expectedError: true },
    ];
    const generated = Array.from({ length: 200 }, () => {
      const input = next() % 1001;
      return { input, expected: input };
    });

    for (const sample of [...boundaries, ...generated]) {
      const expression = sample.expression ?? `sqrt(${sample.input})^2`;
      const output = evaluateExpression(expression);
      expect(output).toHaveProperty('result');
      if (sample.expectedError) {
        expect(output.error).toBeTruthy();
      } else if (sample.expectedResult) {
        expect(output.error).toBeNull();
        expect(output.result).toBe(sample.expectedResult);
      } else {
        expect(output.error).toBeNull();
        expect(Math.abs(output.rawResult - sample.expected)).toBeLessThanOrEqual(
          Math.max(1e-8, Math.abs(sample.expected) * 1e-12),
        );
      }
    }
  });
});

describe('TVM round-trip property', () => {
  // @ac:BS-CALC:REQ-004
  it('round-trip property: recovers PV for seeded TVM inputs and boundaries', () => {
    let seed = 0x2badb002;
    const next = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed;
    };
    const boundaries = [0, -0, 1, -1, Number.MAX_SAFE_INTEGER, '', 'π', '測試'];
    const cases = [
      ...boundaries.map((principal) => ({ principal, annualRate: 0, periods: 1 })),
      ...Array.from({ length: 200 }, () => ({
        principal: 100 + (next() % 99901),
        annualRate: (next() % 2001) / 100,
        periods: 1 + (next() % 360),
      })),
    ];

    for (const sample of cases) {
      const futureValue = solveTVM({
        N: sample.periods,
        IY: sample.annualRate,
        PV: sample.principal,
        PMT: 0,
        FV: '',
        PY: 12,
        timing: 'END',
      });
      expect(futureValue).toHaveProperty('error');
      if (typeof sample.principal !== 'number' || !Number.isFinite(sample.principal)) {
        expect(futureValue.error).toBeTruthy();
        continue;
      }
      expect(futureValue.error).toBeNull();
      const presentValue = solveTVM({
        N: sample.periods,
        IY: sample.annualRate,
        PV: '',
        PMT: 0,
        FV: futureValue.value,
        PY: 12,
        timing: 'END',
      });
      expect(presentValue.error).toBeNull();
      expect(Math.abs(presentValue.value - sample.principal)).toBeLessThanOrEqual(
        Math.max(1e-8, Math.abs(sample.principal) * 1e-12),
      );
    }
  });
});

// @ac:BS-CALC:REQ-004
describe('BA II Plus financial helpers', () => {
  it('computes NPV and IRR for a conventional investment cash flow', () => {
    expect(calculateNPV([-1000, 600, 600], 10).value).toBeCloseTo(41.3223, 3);
    expect(calculateIRR([-1000, 600, 600]).value).toBeCloseTo(13.0662, 3);
  });

  it('computes amortization, depreciation, statistics, bond price, dates, and break-even', () => {
    expect(calculateAmortization(1200, 0, 12, 12, 6).balance).toBeCloseTo(600);
    expect(calculateDepreciation(1000, 100, 3, 1).expense).toBeCloseTo(300);
    expect(calculateStatistics([1, 2, 3]).mean).toBe(2);
    expect(calculateBondPrice(1000, 5, 5, 1, 1).value).toBeCloseTo(1000);
    expect(calculateDateDifference('2026-01-01', '2026-01-02').days).toBe(1);
    expect(calculateBreakEven(1000, 10, 5).units).toBe(200);
  });
});
