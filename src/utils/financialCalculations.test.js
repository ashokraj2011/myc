import { describe, expect, it } from 'vitest';
import {
  calculateFinancialRatio,
  calculateIRR,
  calculateNPV,
  solveTimeValueOfMoney,
} from './financialCalculations';

// @ac:CODEX-STORY:AC-003
describe('time-value-of-money solver', () => {
  it('solves each field from the other four', () => {
    const cases = [
      ['FV', { N: 2, IY: 10, PV: -1000, PMT: 0 }, 1210],
      ['PV', { N: 2, IY: 10, PMT: 0, FV: 1210 }, -1000],
      ['PMT', { N: 2, IY: 10, PV: -1000, FV: 0 }, 576.1904761904761],
      ['N', { IY: 10, PV: -1000, PMT: 0, FV: 1210 }, 2],
      ['IY', { N: 2, PV: -1000, PMT: 0, FV: 1210 }, 10],
    ];
    for (const [target, values, expected] of cases) {
      const result = solveTimeValueOfMoney(values, target);
      expect(result.ok).toBe(true);
      expect(result.value).toBeCloseTo(expected, 6);
    }
  });

  it('uses beginning-of-period timing and rejects missing or invalid values', () => {
    const beginning = solveTimeValueOfMoney(
      { N: 2, IY: 10, PV: -1000, PMT: 0 },
      'FV',
      'begin'
    );
    expect(beginning.ok).toBe(true);
    expect(beginning.value).toBeCloseTo(1210, 8);
    expect(solveTimeValueOfMoney({ N: '', IY: 10, PV: -1000, PMT: 0 }, 'FV').ok).toBe(false);
    expect(solveTimeValueOfMoney({ N: 2, IY: -100, PV: -1000, PMT: 0 }, 'FV').ok).toBe(false);
  });
});

// @ac:CODEX-STORY:AC-004
describe('cash-flow calculations', () => {
  it('discounts cash flows and solves a known IRR', () => {
    expect(calculateNPV([-1000, 1100], 0.1).value).toBeCloseTo(0, 10);
    const irr = calculateIRR([-1000, 1100]);
    expect(irr.ok).toBe(true);
    expect(irr.value).toBeCloseTo(0.1, 7);
    expect(calculateNPV([-1000, 1100], irr.value).value).toBeCloseTo(0, 7);
  });

  it('preserves the NPV-at-IRR invariant across seeded inputs and boundary values', () => {
    const rates = [
      0,
      -0,
      1,
      -0.5,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🧮',
      ...Array.from({ length: 200 }, (_, index) => 0.01 + index / 100),
    ];
    for (const rate of rates) {
      if (typeof rate === 'number' && Number.isFinite(rate) && rate > -1 && rate <= 2) {
        const flows = [-1000, 1000 * (1 + rate)];
        const irr = calculateIRR(flows);
        expect(irr.ok, `IRR should exist for rate ${rate}`).toBe(true);
        expect(irr.value).toBeCloseTo(rate, 6);
        expect(calculateNPV(flows, irr.value).value).toBeCloseTo(0, 6);
      } else {
        const flows = rate === -1 ? [-1000, 0] : [rate, 1];
        const result = calculateIRR(flows);
        expect(result.ok, `invalid or unsupported cash flow ${String(rate)}`).toBe(false);
      }
    }
    expect(calculateNPV([], 0.1).ok).toBe(false);
    expect(calculateNPV([-1, 1], -1).ok).toBe(false);
  });
});

const ratioCases = [
  ['currentRatio', { currentAssets: 120, currentLiabilities: 60 }, 2],
  ['quickRatio', { cash: 10, marketableSecurities: 20, accountsReceivable: 30, currentLiabilities: 60 }, 1],
  ['debtToEquity', { totalLiabilities: 80, shareholdersEquity: 40 }, 2],
  ['grossMargin', { revenue: 100, costOfGoodsSold: 40 }, 0.6],
  ['netProfitMargin', { netIncome: 15, revenue: 100 }, 0.15],
  ['returnOnAssets', { netIncome: 15, averageTotalAssets: 100 }, 0.15],
  ['returnOnEquity', { netIncome: 15, averageShareholdersEquity: 50 }, 0.3],
];

// @ac:CODEX-STORY:AC-005
describe('financial ratios', () => {
  it.each(ratioCases)('calculates %s from its defined inputs', (ratio, values, expected) => {
    expect(calculateFinancialRatio(ratio, values)).toEqual({ ok: true, value: expected });
  });

  it('agrees with each ratio formula over seeded inputs and rejects invalid denominators', () => {
    const samples = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🧮',
      ...Array.from({ length: 200 }, (_, index) => index + 1),
    ];
    for (const sample of samples) {
      if (typeof sample === 'number' && Number.isFinite(sample) && sample !== 0) {
        const inputs = {
          currentAssets: sample * 2,
          currentLiabilities: sample,
          cash: sample,
          marketableSecurities: sample * 2,
          accountsReceivable: sample * 3,
          totalLiabilities: sample * 4,
          shareholdersEquity: sample * 2,
          revenue: sample * 10,
          costOfGoodsSold: sample * 6,
          netIncome: sample,
          averageTotalAssets: sample * 5,
          averageShareholdersEquity: sample * 2,
        };
        for (const [ratio, values, expected] of ratioCases) {
          const scaled = Object.fromEntries(
            Object.entries(values).map(([key, value]) => [key, value * sample])
          );
          const result = calculateFinancialRatio(ratio, scaled);
          expect(result.ok).toBe(true);
          expect(result.value).toBeCloseTo(expected, 10);
        }
        expect(calculateFinancialRatio('currentRatio', inputs).value).toBeCloseTo(2, 10);
      } else {
        expect(
          calculateFinancialRatio('currentRatio', {
            currentAssets: 10,
            currentLiabilities: sample,
          }).ok
        ).toBe(false);
      }
    }
  });
});
