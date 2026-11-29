import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FunctionGrapher } from './FunctionGrapher';

describe('FunctionGrapher', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'clientWidth', 'get').mockReturnValue(800);
    vi.spyOn(HTMLCanvasElement.prototype, 'clientHeight', 'get').mockReturnValue(280);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => ({
      scale: vi.fn(),
      fillRect: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
      fillText: vi.fn(),
      ellipse: vi.fn(),
    }));
  });

  // @ac:V1-STORY:AC-001
  it('plots valid expressions while retaining grid and axes', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByPlaceholderText('e.g. sin(x)');
    await user.clear(input);
    await user.type(input, 'x^2');

    expect(input).toHaveValue('x^2');
    expect(screen.getByTitle('Zoom In')).toBeInTheDocument();
    expect(screen.getByTitle('Plot Settings')).toBeInTheDocument();
    expect(screen.getByText('x^2 + y^2 = 36')).toBeInTheDocument();
    const context = HTMLCanvasElement.prototype.getContext.mock.results.at(-1)?.value;
    expect(context?.lineTo).toHaveBeenCalled();
  });

  // @ac:V1-STORY:AC-002
  it('draws a radius-6 circle at the origin', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByPlaceholderText('e.g. sin(x)');
    await user.clear(input);
    await user.type(input, 'x^2 + y^2 = 36');

    const context = HTMLCanvasElement.prototype.getContext.mock.results.at(-1)?.value;
    expect(context?.moveTo).toHaveBeenCalledWith(520, 140);
    expect(context?.lineTo).toHaveBeenCalled();

    const linePoints = context.lineTo.mock.calls;
    expect(linePoints.some(([x, y]) => Math.abs(x - 400) < 1 && Math.abs(y - 20) < 1)).toBe(true);
    expect(linePoints.some(([x, y]) => Math.abs(x - 280) < 1 && Math.abs(y - 140) < 1)).toBe(true);
    expect(linePoints.some(([x, y]) => Math.abs(x - 400) < 1 && Math.abs(y - 260) < 1)).toBe(true);
  });

  it('keeps the fitted view scale when switching from a circle to a preset', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByPlaceholderText('e.g. sin(x)');
    await user.clear(input);
    await user.type(input, 'x^2 + y^2 = 36');
    await user.click(screen.getByRole('button', { name: 'sin(x)' }));

    const context = HTMLCanvasElement.prototype.getContext.mock.results.at(-1)?.value;
    const expectedYAtXOne = 140 - Math.sin(1) * 20;
    expect(context.lineTo.mock.calls.some(
      ([x, y]) => x === 420 && Math.abs(y - expectedYAtXOne) < 0.1,
    )).toBe(true);
  });

  it('keeps the existing canvas after invalid input', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    const input = screen.getByPlaceholderText('e.g. sin(x)');
    await user.clear(input);
    await user.type(input, 'x^2');
    const context = HTMLCanvasElement.prototype.getContext.mock.results.at(-1)?.value;
    const validLineCount = context.lineTo.mock.calls.length;

    await user.clear(input);
    await user.type(input, 'not a valid expression');

    expect(screen.getByText('Invalid function syntax')).toBeInTheDocument();
    expect(context.lineTo).toHaveBeenCalledTimes(validLineCount);
  });

  it('supports zoom, reset, pan controls, and plot settings', async () => {
    const user = userEvent.setup();
    render(<FunctionGrapher soundEnabled={false} />);

    await user.click(screen.getByTitle('Zoom In'));
    await user.click(screen.getByTitle('Zoom Out'));
    await user.click(screen.getByTitle('Reset View'));
    await user.click(screen.getByTitle('Plot Settings'));

    expect(screen.getByText('Show grid')).toBeInTheDocument();
  });
});
