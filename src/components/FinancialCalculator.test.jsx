import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FinancialCalculator } from './FinancialCalculator';
import { evaluateExpression } from '../utils/evaluator';
import { calculateIRR, calculateNPV } from '../utils/financialCalculations';

const clickTab = (user, label) => {
  const button = [...document.querySelectorAll('.financial-tabs button')].find(
    (candidate) => candidate.textContent.trim() === label
  );
  if (!button) throw new Error(`No Financial tab found with label "${label}"`);
  return user.click(button);
};

// @ac:CODEX-STORY:AC-002
describe('BA II Plus arithmetic keypad', () => {
  it('evaluates each arithmetic operation from the visible keys', async () => {
    const user = userEvent.setup();
    render(<FinancialCalculator soundEnabled={false} />);

    await user.click(screen.getByRole('button', { name: '7' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: '=' }));
    expect(screen.getByText('12')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'CE/C' }));
    await user.click(screen.getByRole('button', { name: '9' }));
    await user.click(screen.getByRole('button', { name: '−' }));
    await user.click(screen.getByRole('button', { name: '4' }));
    await user.click(screen.getByRole('button', { name: '=' }));
    expect(document.querySelector('.ba2-screen output').textContent).toBe('5');
  });

  // @property:P1
  // @ac:CODEX-STORY:AC-002
  it('preserves the arithmetic oracle across seeded inputs and boundary values', () => {
    const samples = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      '',
      '🧮',
      ...Array.from({ length: 200 }, (_, index) => index - 100),
    ];
    for (const [index, left] of samples.entries()) {
      if (typeof left !== 'number' || !Number.isFinite(left)) {
        const result = evaluateExpression(left === '' ? '' : `${left} + 1`);
        expect(result.result).toBe(left === '' ? '0' : 'Error');
        continue;
      }
      const right = (index % 17) - 8 || 1;
      for (const [operator, expected] of [
        ['+', left + right],
        ['-', left - right],
        ['×', left * right],
        ['÷', left / right],
      ]) {
        const result = evaluateExpression(`${left} ${operator} ${right}`);
        expect(result.error).toBeNull();
        expect(result.rawResult).toBeCloseTo(expected, 8);
      }
    }
    expect(evaluateExpression('1 ÷ 0').result).toBe('Error');
  });
});

// @ac:CODEX-STORY:AC-003
describe('TVM interface', () => {
  it('solves the approved future-value example from the visible fields', async () => {
    const user = userEvent.setup();
    render(<FinancialCalculator soundEnabled={false} />);
    await clickTab(user, 'TVM');

    await user.type(screen.getByLabelText('N'), '2');
    await user.type(screen.getByLabelText('I/Y (%)'), '10');
    await user.type(screen.getByLabelText('PV'), '-1000');
    await user.type(screen.getByLabelText('PMT'), '0');
    await user.selectOptions(screen.getByRole('combobox', { name: 'TVM field to solve' }), 'FV');
    await user.click(screen.getByRole('button', { name: 'Solve FV' }));

    expect(document.querySelector('.ba2-result').textContent).toBe('1,210');
  });
});

// @ac:CODEX-STORY:AC-004
describe('cash-flow interface', () => {
  it('shows NPV and IRR for the same cash-flow series', async () => {
    const user = userEvent.setup();
    render(<FinancialCalculator soundEnabled={false} />);
    await clickTab(user, 'NPV / IRR');
    await user.type(screen.getByRole('textbox', { name: 'Cash flows' }), '-1000, 1100');
    await user.type(screen.getByLabelText('Discount rate (%)'), '10');

    await user.click(screen.getByRole('button', { name: 'Calculate NPV' }));
    expect(document.querySelector('.ba2-result').textContent).toBe('0');
    await user.click(screen.getByRole('button', { name: 'Calculate IRR' }));
    expect(document.querySelector('.ba2-result').textContent).toBe('10%');
  });

  // @property:P2
  // @ac:CODEX-STORY:AC-004
  it('keeps NPV near zero for seeded convergent IRR inputs', () => {
    const rates = [
      0,
      -0,
      1,
      -1,
      Number.MAX_SAFE_INTEGER,
      ...Array.from({ length: 200 }, (_, index) => -0.5 + index / 200),
    ];

    for (const rate of rates) {
      if (rate === -1) {
        expect(calculateIRR([-100, 0]).ok).toBe(false);
        continue;
      }
      if (rate === Number.MAX_SAFE_INTEGER) {
        expect(calculateIRR([-100, Number.MAX_SAFE_INTEGER]).ok).toBe(false);
        continue;
      }

      const cashFlows = [-100, 100 * (1 + rate)];
      const irr = calculateIRR(cashFlows);
      expect(irr.ok).toBe(true);
      const npv = calculateNPV(cashFlows, irr.value);
      expect(npv.ok).toBe(true);
      expect(npv.value).toBeCloseTo(0, 6);
    }

    expect(calculateIRR(['', 1]).ok).toBe(false);
    expect(calculateIRR(['🧮', 1]).ok).toBe(false);
  });
});

// @ac:CODEX-STORY:AC-005
describe('ratio interface', () => {
  it('calculates the selected ratio from its labeled inputs', async () => {
    const user = userEvent.setup();
    render(<FinancialCalculator soundEnabled={false} />);
    await clickTab(user, 'Ratios');
    await user.type(screen.getByLabelText('Current assets'), '120');
    await user.type(screen.getByLabelText('Current liabilities'), '60');
    await user.click(screen.getByRole('button', { name: 'Calculate ratio' }));
    expect(document.querySelector('.ba2-result').textContent).toBe('2');
  });
});
