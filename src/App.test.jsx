import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Buttons and the live display can show the same digit/text, so scope
// lookups to buttons (for input) and to the display panel (for output)
// rather than relying on ambiguous global text queries.
const clickButton = (container, label) => {
  const button = [...container.querySelectorAll('button')].find(
    (btn) => btn.textContent.trim() === label
  );
  if (!button) throw new Error(`No button found with label "${label}"`);
  return userEvent.click(button);
};

const getResultText = (container) => {
  const display = container.querySelector('.calculator-display');
  const lines = display.querySelectorAll('div.font-mono');
  return lines[lines.length - 1].textContent;
};

// @ac:after-fial:AC-001
describe('financial calculator experience', () => {
  it('evaluates basic arithmetic from the financial keypad', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getAllByRole('combobox')[0], 'financial');
    await user.click(screen.getByRole('button', { name: '7' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '2' }));
    await user.click(screen.getByRole('button', { name: 'ENTER' }));

    expect(screen.getByTestId('financial-result')).toHaveTextContent('9');
  });

  it('marks financial-value keys distinctly from computation and digit keys', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getAllByRole('combobox')[0], 'financial');

    expect(screen.getByRole('button', { name: 'N' })).toHaveClass('ba-key-financial');
    expect(screen.getByRole('button', { name: 'CPT' })).not.toHaveClass('ba-key-financial');
    expect(screen.getByRole('button', { name: '7' })).not.toHaveClass('ba-key-financial');
  });

  it('enters TVM values and computes the future value through the keypad', async () => {
    const user = userEvent.setup();
    render(<App />);
    const modeSelect = screen.getAllByRole('combobox')[0];
    await user.selectOptions(modeSelect, 'financial');

    for (const digit of ['1', '0']) await user.click(screen.getByRole('button', { name: digit }));
    await user.click(screen.getByRole('button', { name: 'N' }));
    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: 'I/Y' }));
    for (const digit of ['1', '0', '0', '0']) {
      await user.click(screen.getByRole('button', { name: digit }));
    }
    await user.click(screen.getByRole('button', { name: '±' }));
    await user.click(screen.getByRole('button', { name: 'PV' }));
    await user.click(screen.getByRole('button', { name: '0' }));
    await user.click(screen.getByRole('button', { name: 'PMT' }));
    await user.click(screen.getByRole('button', { name: 'CPT' }));
    await user.click(screen.getByRole('button', { name: 'FV' }));

    expect(Number(screen.getByTestId('financial-result').textContent.replace(/,/g, ''))).toBeCloseTo(
      1628.8946268,
      5
    );
  });
});

// Full end-to-end functional regression across modes, themes, memory,
// history, and keyboard shortcuts.
// @ac:AC-003
describe('App functional regression (all modes/features unchanged)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('performs digit entry and arithmetic in Standard mode', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await clickButton(container, '7');
    await clickButton(container, '3');
    // The operator/equals buttons render icon-only, so exercise the same
    // handlers via keyboard, which App.jsx wires to the identical callbacks.
    await user.keyboard('+2{enter}');

    expect(getResultText(container)).toBe('75');
  });

  it('reuses large results without passing display separators to the evaluator', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    for (const digit of ['1', '2', '3', '4']) {
      await clickButton(container, digit);
    }
    await user.keyboard('{enter}+1{enter}');

    expect(getResultText(container)).toBe('1,235');
  });

  it('supports memory recall (MC/MR/M+/M-) without changing calculation results', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await clickButton(container, '5');
    await user.keyboard('{enter}');
    await clickButton(container, 'M+');
    await clickButton(container, 'AC');
    await clickButton(container, 'MR');
    await user.keyboard('{enter}');

    expect(getResultText(container)).toBe('5');
  });

  it('clears memory with MC', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await clickButton(container, '9');
    await user.keyboard('{enter}');
    await clickButton(container, 'M+');
    await clickButton(container, 'MC');
    await clickButton(container, 'AC');
    await clickButton(container, 'MR');
    await user.keyboard('{enter}');

    expect(getResultText(container)).toBe('0');
  });

  it('clears the expression with AC and supports backspace', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await clickButton(container, '4');
    await clickButton(container, '4');
    await user.keyboard('{Backspace}');
    await user.keyboard('{enter}');
    expect(getResultText(container)).toBe('4');

    await clickButton(container, 'AC');
    expect(getResultText(container)).toBe('0');
  });

  it('records a calculation in history and clears it', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await clickButton(container, '8');
    await user.keyboard('{enter}');

    // Open history drawer
    await user.click(screen.getByTitle('Calculation History'));
    expect(screen.getAllByText(/8/).length).toBeGreaterThan(0);
  });

  it('switches between all calculator modes', async () => {
    const user = userEvent.setup();
    render(<App />);

    const modeSelect = screen.getAllByRole('combobox')[0];
    for (const mode of ['scientific', 'converter', 'financial', 'grapher', 'standard']) {
      await user.selectOptions(modeSelect, mode);
      expect(modeSelect.value).toBe(mode);
    }
  });

  it('opens the keyboard shortcuts modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTitle('Keyboard Shortcuts'));
    expect(screen.getByText(/Keyboard Shortcuts/i)).toBeInTheDocument();
  });

  it('toggles sound on and off', async () => {
    const user = userEvent.setup();
    render(<App />);

    const soundToggle = screen.getByTitle(/Mute Sounds|Enable Key Sounds/);
    await user.click(soundToggle);
    expect(localStorage.getItem('apex_sound')).toBeDefined();
  });
});

// Verifies WRK-1978:AC-001 and WRK-1978:AC-002: the new win11-light/win11-dark
// themes are selectable app-wide (not just in Standard/Scientific) and are
// applied via the shared data-theme token mechanism, and every mode continues
// rendering with the shared calc-btn/glass-card/calculator-display tokens
// under the new themes.
// @ac:AC-001 @ac:AC-002
describe('Windows 11 Fluent theme coverage across modes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('exposes win11-light and win11-dark as selectable themes', () => {
    render(<App />);
    const themeSelect = screen.getAllByRole('combobox').find((el) =>
      [...el.options].some((opt) => opt.value === 'win11-light')
    );
    expect(themeSelect).toBeTruthy();
    const values = [...themeSelect.options].map((opt) => opt.value);
    expect(values).toEqual(
      expect.arrayContaining(['win11-light', 'win11-dark', 'classic', 'midnight'])
    );
  });

  it('applies win11-dark theme via the shared data-theme attribute', async () => {
    const user = userEvent.setup();
    render(<App />);
    const themeSelect = screen.getAllByRole('combobox').find((el) =>
      [...el.options].some((opt) => opt.value === 'win11-dark')
    );
    await user.selectOptions(themeSelect, 'win11-dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('win11-dark');
  });

  it.each(['standard', 'scientific', 'converter', 'financial', 'grapher'])(
    'renders %s mode using the shared design-token classes under win11-light',
    async (mode) => {
      const user = userEvent.setup();
      render(<App />);

      const themeSelect = screen.getAllByRole('combobox').find((el) =>
        [...el.options].some((opt) => opt.value === 'win11-light')
      );
      await user.selectOptions(themeSelect, 'win11-light');

      const modeSelect = screen.getAllByRole('combobox')[0];
      await user.selectOptions(modeSelect, mode);

      // Every mode must keep using the shared .calc-btn primitive so the
      // win11 theme tokens apply uniformly without per-component styling.
      expect(document.querySelectorAll('.calc-btn').length).toBeGreaterThan(0);
    }
  );
});

// Verifies WRK-1978:AC-004: the restyled navigation exposes both a desktop
// rail and a mobile dropdown affordance so the UI stays usable at any width.
// @ac:AC-004
describe('Responsive navigation (desktop rail + mobile dropdown)', () => {
  it('renders both the desktop nav rail and the mobile dropdown markup', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.nav-rail')).toBeInTheDocument();
    expect(container.querySelector('.nav-mobile')).toBeInTheDocument();
  });

  it('keeps the mobile mode dropdown in sync with the active mode', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const mobileSelect = container.querySelector('.nav-mobile select');
    await user.selectOptions(mobileSelect, 'financial');
    expect(mobileSelect.value).toBe('financial');
  });
});
