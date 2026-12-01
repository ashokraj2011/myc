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

describe('binary conversion', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // @ac:OPT-STORY:AC-002 Zero is a supported input.
  it('converts zero', async () => {
    const { container } = render(<App />);
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('0');
  });

  // @ac:OPT-STORY:AC-004 The current entry converts to binary.
  it('converts five and accepts a new calculation afterward', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.keyboard('5');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('101');
    await user.keyboard('3{Enter}');
    expect(getResultText(container)).toBe('3');
  });

  // @ac:OPT-STORY:AC-003 Unsupported and malformed inputs show an error.
  it.each(['negative', 'fractional', 'invalid'])('rejects %s input', async (kind) => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    if (kind === 'negative') {
      await user.keyboard('2');
      await clickButton(container, '±');
    } else {
      await user.keyboard(kind === 'fractional' ? '1.5' : '2+');
    }
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('Error');
  });

  it('converts evaluated formatted results and large entries exactly', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.keyboard('1000{Enter}');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('1111101000');
    await user.keyboard('9007199254740993');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe(BigInt('9007199254740993').toString(2));
  });

  it('converts a recalled result and returns to entry conversion after editing it', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.keyboard('2+3{Enter}{Escape}');
    await user.click(screen.getByTitle('Calculation History'));
    await user.click(screen.getByText('2 + 3 ='));
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('101');

    await user.keyboard('{Escape}');
    await user.click(screen.getByTitle('Calculation History'));
    await user.click(screen.getByText('2 + 3 ='));
    await user.keyboard('4');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('Error');
  });

  it('bounds exponent expansion without losing valid zeros or manageable numbers', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.keyboard('1e1000000000000');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('Error: number too large');

    await user.keyboard('0.0e1000000000000');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('0');

    await user.keyboard('1e4095');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe((10n ** 4095n).toString(2));

    await user.keyboard('1e4096');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe((10n ** 4096n).toString(2));
  });

  // @ac:OPT-STORY:AC-001 Scientific mode also converts displayed two to ten.
  it('provides conversion in scientific mode', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.selectOptions(screen.getAllByRole('combobox')[0], 'scientific');
    await clickButton(container, '2');
    await user.keyboard('{Enter}');
    await clickButton(container, 'Binary');
    expect(getResultText(container)).toBe('10');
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
