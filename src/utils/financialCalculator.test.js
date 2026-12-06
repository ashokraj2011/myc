import { describe, expect, it } from 'vitest';
import { solveTVM } from './financialCalculator';

// @ac:after-fial:AC-001
describe('solveTVM', () => {
  it('computes future value from periods, rate, present value, and payment', () => {
    const result = solveTVM(
      { N: 10, 'I/Y': 5, PV: -1000, PMT: 0, FV: null, begin: false },
      'FV'
    );

    expect(result).toBeCloseTo(1628.8946268, 5);
  });

  it('solves a missing period count and rate from the other TVM values', () => {
    const periodCount = solveTVM(
      { N: null, 'I/Y': 5, PV: -1000, PMT: 0, FV: 1628.8946268, begin: false },
      'N'
    );
    const rate = solveTVM(
      { N: 10, 'I/Y': null, PV: -1000, PMT: 0, FV: 1628.8946268, begin: false },
      'I/Y'
    );

    expect(periodCount).toBeCloseTo(10, 5);
    expect(rate).toBeCloseTo(5, 5);
  });

  it('rejects incomplete or invalid target calculations', () => {
    expect(solveTVM({ N: 10, 'I/Y': 5, PV: -1000, PMT: null, FV: null }, 'FV')).toBeNull();
    expect(solveTVM({ N: 10, 'I/Y': 5, PV: -1000, PMT: 0, FV: null }, 'unknown')).toBeNull();
    expect(solveTVM(null, 'unknown')).toBeNull();
  });

  it('uses the ordinary payment factor at the exact near-zero rate boundary', () => {
    const annualRate = 1e-10;
    const periodicRate = annualRate / 100;
    const expected = -(((1 + periodicRate) ** 2 - 1) / periodicRate);
    const result = solveTVM(
      { N: 2, 'I/Y': annualRate, PV: 0, PMT: 1, FV: null, begin: false },
      'FV'
    );

    expect(result).toBe(expected);
  });

});
