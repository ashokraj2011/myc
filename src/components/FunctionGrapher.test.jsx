import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FunctionGrapher } from './FunctionGrapher';
import {
  MAX_EXPRESSIONS,
  MAX_EXPRESSION_LENGTH,
  validateAndCompileExpression,
  extractImplicitSegments,
} from '../utils/graphPlotter';

// @clause:GEMINI-CHANGE:REQ-001
// @clause:GEMINI-CHANGE:REQ-002
// @clause:GEMINI-CHANGE:REQ-003
describe('FunctionGrapher', () => {
  it('starts empty with no plotted expressions and plots a valid 2D Cartesian expression', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    expect(screen.getByText(/Expressions \(0\/10/i)).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: /Plotted expressions/i })).not.toBeInTheDocument();

    const input = screen.getByLabelText('Expression input');
    await user.type(input, 'y = 2*x + 1');
    await user.click(screen.getByRole('button', { name: /Plot/i }));

    expect(screen.getByText(/Expressions \(1\/10/i)).toBeInTheDocument();
    expect(screen.getByText('y = 2*x + 1')).toBeInTheDocument();
  });

  it('plots x^2 + y^2 = 36 as an origin-centered circle of radius 6 units', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByLabelText('Expression input');
    await user.type(input, 'x^2 + y^2 = 36');
    await user.click(screen.getByRole('button', { name: /Plot/i }));

    expect(screen.getByText('x^2 + y^2 = 36')).toBeInTheDocument();

    const compiled = validateAndCompileExpression('x^2 + y^2 = 36', 0);
    expect(compiled.ok).toBe(true);
    expect(compiled.kind).toBe('implicit');

    const viewport = { width: 600, height: 420, centerX: 300, centerY: 210, scale: 25 };
    const segments = extractImplicitSegments(compiled.evaluateXY, viewport, 3);
    expect(segments.length).toBeGreaterThan(20);

    for (const [x1, y1] of segments) {
      const mx = (x1 - viewport.centerX) / viewport.scale;
      const my = (viewport.centerY - y1) / viewport.scale;
      const r = Math.hypot(mx, my);
      expect(r).toBeCloseTo(6, 0);
    }
  });

  it('accepts at most 10 expressions and leaves existing expressions unchanged on the 11th', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByLabelText('Expression input');
    const plotBtn = screen.getByRole('button', { name: /Plot/i });

    for (let i = 1; i <= MAX_EXPRESSIONS; i++) {
      await user.type(input, `x + ${i}`);
      await user.click(plotBtn);
    }

    expect(screen.getByText(/Expressions \(10\/10/i)).toBeInTheDocument();

    await user.type(input, 'x + 11');
    await user.click(plotBtn);

    expect(screen.getByRole('alert')).toHaveTextContent(/Maximum of 10 expressions/i);
    expect(screen.getByText(/Expressions \(10\/10/i)).toBeInTheDocument();
    expect(screen.queryByText('x + 11')).not.toBeInTheDocument();
  });

  it('accepts a 500-character expression and rejects a 501-character expression without changing existing graph', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByLabelText('Expression input');
    const plotBtn = screen.getByRole('button', { name: /Plot/i });

    await user.type(input, 'sin(x)');
    await user.click(plotBtn);
    expect(screen.getByText(/Expressions \(1\/10/i)).toBeInTheDocument();

    const exact500 = 'x' + ' '.repeat(MAX_EXPRESSION_LENGTH - 1);
    expect(exact500.length).toBe(500);
    expect(validateAndCompileExpression(exact500, 1).ok).toBe(true);

    const over500 = 'x' + ' + 1'.repeat(125);
    expect(over500.length).toBe(501);
    expect(validateAndCompileExpression(over500, 1).ok).toBe(false);

    await user.clear(input);
    await user.type(input, over500);
    await user.click(plotBtn);

    expect(screen.getByRole('alert')).toHaveTextContent(/500-character limit/i);
    expect(screen.getByText(/Expressions \(1\/10/i)).toBeInTheDocument();
    const list = screen.getByRole('list', { name: /Plotted expressions/i });
    expect(within(list).getByText('sin(x)')).toBeInTheDocument();
  });

  it('rejects invalid expressions without modifying existing plotted expressions', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByLabelText('Expression input');
    const plotBtn = screen.getByRole('button', { name: /Plot/i });

    await user.type(input, 'x^2');
    await user.click(plotBtn);
    expect(screen.getByText(/Expressions \(1\/10/i)).toBeInTheDocument();

    await user.type(input, 'unknownSymbol + 1');
    await user.click(plotBtn);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Expressions \(1\/10/i)).toBeInTheDocument();
    expect(screen.getByText('x^2')).toBeInTheDocument();
  });
});
