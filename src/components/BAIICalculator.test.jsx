import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { playSound } from '../utils/audio';
import { BAIICalculator } from './BAIICalculator';

vi.mock('../utils/audio', () => ({ playSound: vi.fn() }));

// @ac:BS-CALC:AC-002
describe('BA II Plus calculator', () => {
  // @ac:BS-CALC:AC-001
  it('renders the reference display and keypad row order', () => {
    render(<App />);

    const calculator = screen.getByRole('region', { name: 'BA II Plus calculator' });
    expect(within(calculator).getByLabelText('Calculator result')).toHaveTextContent('0');
    const keypad = calculator.querySelector('.baii-keypad');
    expect(keypad).not.toBeNull();
    expect(within(keypad).getAllByRole('button').slice(0, 15).map((button) => button.getAttribute('aria-label'))).toEqual([
      'QUIT', 'SET', 'DEL', 'INS', 'ON|OFF',
      '2ND', 'CF', 'NPV', 'IRR', '→',
      'N', 'I/Y', 'PV', 'PMT', 'FV',
    ]);
  });

  it('starts on the BA II Plus-style calculator and displays a basic calculation', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('region', { name: 'BA II Plus calculator' })).toBeInTheDocument();
    for (const label of ['7', '3', '+', '2', '=']) {
      await user.click(screen.getByRole('button', { name: label }));
    }

    expect(screen.getByLabelText('Calculator result')).toHaveTextContent('75');
  });

  it('applies a scientific function to the current entry', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '9' }));
    await user.click(screen.getByRole('button', { name: '√x' }));

    expect(screen.getByLabelText('Calculator result')).toHaveTextContent('3');
  });

  // @ac:BS-CALC:REQ-002
  it('starts a fresh entry after a scientific result', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '9' }));
    await user.click(screen.getByRole('button', { name: '√x' }));
    await user.click(screen.getByRole('button', { name: '4' }));
    await user.click(screen.getByRole('button', { name: '=' }));

    expect(screen.getByLabelText('Calculator result')).toHaveTextContent('4');
  });

  // @ac:BS-CALC:REQ-003
  it('computes combinations using the final factorial factor', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: '2ND' }));
    await user.click(screen.getByRole('button', { name: 'nCr' }));
    await user.click(screen.getByRole('button', { name: '2' }));
    await user.click(screen.getByRole('button', { name: '=' }));

    expect(screen.getByLabelText('Calculator result')).toHaveTextContent('10');
  });

  it('uses the clear sound only for clear actions', async () => {
    const user = userEvent.setup();
    render(<BAIICalculator soundEnabled onOpenFinancial={() => {}} />);
    vi.mocked(playSound).mockClear();

    await user.click(screen.getByRole('button', { name: '7' }));
    expect(playSound).toHaveBeenLastCalledWith('digit', true);

    await user.click(screen.getByRole('button', { name: 'AC' }));
    expect(playSound).toHaveBeenLastCalledWith('clear', true);
  });

  it('opens TVM and cash-flow controls from their labeled financial keys', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'PV' }));
    expect(screen.getByText('Time Value of Money')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Calculator/ }));

    await user.click(screen.getByRole('button', { name: 'NPV' }));
    expect(screen.getByRole('heading', { name: 'Cash Flow' })).toBeInTheDocument();
    expect(screen.getByText('NPV')).toBeInTheDocument();
  });
});
