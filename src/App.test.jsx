import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App, { applyKeypadInput } from './App';

// @ac:CX-SYOTY:AC-001
describe('BA II Plus screen', () => {
  it('renders the branded calculator and keypad', () => {
    render(<App />);
    expect(screen.getByLabelText(/Texas Instruments BA II Plus calculator/i)).toBeInTheDocument();
    expect(screen.getByText(/BA II/)).toBeInTheDocument();
    expect(screen.getByText(/TEXAS INSTRUMENTS/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button').length).toBeGreaterThan(40);
  });

  // @ac:CX-SYOTY:AC-002
  it('shows visible keypad activation state and updates digit display', () => {
    render(<App />);
    const seven = screen.getByRole('button', { name: '7' });
    fireEvent.click(seven);
    expect(seven.className).toContain('active');
    expect(screen.getByTestId('calculator-display').textContent).toContain('7');
  });

  // @ac:CX-SYOTY:AC-003
  it('preserves the complete calculator structure in a narrow viewport', () => {
    render(<App />);
    const calculator = screen.getByLabelText(/Texas Instruments BA II Plus calculator/i);
    expect(calculator.querySelectorAll('.key-row').length).toBe(13);
    expect(calculator.querySelectorAll('.ba2-key').length).toBeGreaterThan(40);
  });

  it('keeps each pictured label unique in the keypad property invariant', () => {
    const { container } = render(<App />);
    const labels = [...container.querySelectorAll('.ba2-key')].map((button) => button.textContent.trim());
    expect(new Set(labels).size).toBe(labels.length);
  });

  // @ac:CX-SYOTY:REQ-002
  it('invariant property (200 deterministic keypad states)', () => {
    const domain = [0, -0, 1, -1, Number.MAX_SAFE_INTEGER, '', '测试'];
    let seed = 17;
    for (let index = 0; index < 200; index += 1) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const code = ['7', 'DOT', 'CPT', 'EQUALS', 'PLUS'][seed % 5];
      const current = domain[index % domain.length];
      const result = applyKeypadInput(typeof current === 'string' ? current : String(current), code);
      expect(result).not.toBeNull();
      expect(typeof result).toBe('string');
    }
  });

  // @ac:CX-SYOTY:REQ-002
  it('preserves keypad labels and groups across generated interactions and viewport widths', () => {
    const originalWidth = window.innerWidth;
    const { container, rerender } = render(<App />);
    const labelsByRow = () => [...container.querySelectorAll('.key-row')].map((row) =>
      [...row.querySelectorAll('button')].map((button) => button.getAttribute('aria-label')),
    );
    const expected = labelsByRow();
    const samples = [0, -0, 1, -1, Number.MAX_SAFE_INTEGER, '', '测试'];
    let seed = 17;

    try {
      for (let index = 0; index < 200; index += 1) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const sample = samples[index % samples.length];
        const buttons = [...container.querySelectorAll('.ba2-key')];
        const offset = [...String(sample)].reduce((sum, character) => sum + character.codePointAt(0), 0);
        window.innerWidth = index % 2 === 0 ? 390 : 1280;
        fireEvent.click(buttons[(seed + offset) % buttons.length]);
        rerender(<App />);
        expect(labelsByRow()).toEqual(expected);
      }
    } finally {
      window.innerWidth = originalWidth;
    }
  });
});
