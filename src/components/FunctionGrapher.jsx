import React, { useState, useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Plus, X } from 'lucide-react';
import { playSound } from '../utils/audio';
import {
  MAX_EXPRESSIONS,
  MAX_EXPRESSION_LENGTH,
  PLOT_COLORS,
  validateAndCompileExpression,
  extractImplicitSegments,
} from '../utils/graphPlotter';

const PRESETS = [
  { label: 'x² + y² = 36', expr: 'x^2 + y^2 = 36' },
  { label: 'sin(x)', expr: 'sin(x)' },
  { label: 'x² - 4', expr: 'x^2 - 4' },
  { label: 'cos(x) * x', expr: 'cos(x) * x' },
];

// @clause:GEMINI-CHANGE:REQ-001 Plots valid 2D Cartesian explicit and implicit expressions entered by public visitors
// @clause:GEMINI-CHANGE:REQ-002 Renders x^2 + y^2 = 36 as an unclipped origin-centered radius-6 circle on canvas
// @clause:GEMINI-CHANGE:REQ-003 Enforces max 10 expressions and 500-char limit, keeping existing graph unchanged on rejection
// @clause:GEMINI-CHANGE:REQ-004 Renders the grapher directly for public visitors without any sign-in step
/**
 * Interactive 2D Cartesian function and implicit-equation grapher component.
 * @param {{ soundEnabled?: boolean }} props - Component props controlling UI click audio.
 */
export const FunctionGrapher = ({ soundEnabled }) => {
  const [inputValue, setInputValue] = useState('');
  const [expressions, setExpressions] = useState([]);
  const [scale, setScale] = useState(25); // Pixels per unit; 6 units = 150px fits comfortably unclipped
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [error, setError] = useState(null);
  const canvasRef = useRef(null);
  const nextIdRef = useRef(1);

  const addExpression = (rawExpr) => {
    const validation = validateAndCompileExpression(rawExpr, expressions.length);
    if (!validation.ok) {
      setError(validation.error);
      return false;
    }

    const id = nextIdRef.current++;
    const color = PLOT_COLORS[(id - 1) % PLOT_COLORS.length];
    setExpressions((prev) => [
      ...prev,
      { id, raw: validation.raw, color },
    ]);
    setInputValue('');
    setError(null);
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    playSound('click', soundEnabled);
    addExpression(inputValue);
  };

  const handleRemove = (id) => {
    playSound('click', soundEnabled);
    setExpressions((prev) => prev.filter((item) => item.id !== id));
    setError(null);
  };

  // Render canvas graph whenever expressions, scale, or offset changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth || 600;
    const height = canvas.clientHeight || 420;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Clear background
    ctx.fillStyle = '#050a14';
    ctx.fillRect(0, 0, width, height);

    const centerX = width / 2 + offset.x;
    const centerY = height / 2 + offset.y;

    // Draw Grid Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;

    // Vertical grid
    const startX = Math.floor(-centerX / scale);
    const endX = Math.ceil((width - centerX) / scale);
    for (let x = startX; x <= endX; x++) {
      const px = centerX + x * scale;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();

      if (x !== 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.font = '10px monospace';
        ctx.fillText(x.toString(), px + 2, centerY + 12);
      }
    }

    // Horizontal grid
    const startY = Math.floor(-centerY / scale);
    const endY = Math.ceil((height - centerY) / scale);
    for (let y = startY; y <= endY; y++) {
      const py = centerY + y * scale;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();

      if (y !== 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.font = '10px monospace';
        ctx.fillText((-y).toString(), centerX + 4, py - 2);
      }
    }

    // Draw Main Axes (X & Y)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Plot each expression
    for (const item of expressions) {
      const compiled = validateAndCompileExpression(item.raw, 0);
      if (!compiled.ok) continue;

      ctx.strokeStyle = item.color;
      ctx.lineWidth = 2.5;

      if (compiled.kind === 'implicit') {
        const segments = extractImplicitSegments(
          compiled.evaluateXY,
          { width, height, centerX, centerY, scale },
          3
        );
        ctx.beginPath();
        for (const [x1, y1, x2, y2] of segments) {
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      } else {
        ctx.beginPath();
        let isDrawing = false;
        const step = 2;

        for (let px = 0; px <= width; px += step) {
          const xVal = (px - centerX) / scale;
          try {
            const yVal = compiled.evaluateX(xVal);
            if (typeof yVal === 'number' && !isNaN(yVal) && isFinite(yVal)) {
              const py = centerY - yVal * scale;
              if (py >= -height && py <= height * 2) {
                if (!isDrawing) {
                  ctx.moveTo(px, py);
                  isDrawing = true;
                } else {
                  ctx.lineTo(px, py);
                }
              } else {
                isDrawing = false;
              }
            } else {
              isDrawing = false;
            }
          } catch {
            isDrawing = false;
          }
        }
        ctx.stroke();
      }
    }
  }, [expressions, scale, offset]);

  return (
    <div
      className="w-full flex flex-col gap-4 animate-fade-in p-1"
      data-testid="function-grapher"
      data-expression-count={expressions.length}
    >
      {/* Controls & Input */}
      <div className="glass-card p-4 flex flex-col gap-3">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
        >
          <div className="flex-1 flex items-center u-bg-btn-num-bg border u-border-card-border rounded-xl px-3 py-2 font-mono">
            <span className="u-text-text-accent font-bold mr-2 text-sm">expr</span>
            <input
              type="text"
              aria-label="Expression input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. x^2 + y^2 = 36 or sin(x)"
              className="bg-transparent border-none outline-none u-text-text-main w-full text-sm font-semibold"
            />
          </div>

          <div className="flex items-center gap-1.5 justify-end">
            <button
              type="submit"
              title="Plot Expression"
              className="calc-btn px-3 py-2 u-bg-btn-op-bg u-text-text-accent font-semibold text-xs flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Plot
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click', soundEnabled);
                setScale((s) => Math.min(s * 1.25, 200));
              }}
              title="Zoom In"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click', soundEnabled);
                setScale((s) => Math.max(s / 1.25, 10));
              }}
              title="Zoom Out"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click', soundEnabled);
                setScale(25);
                setOffset({ x: 0, y: 0 });
              }}
              title="Reset View"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Preset Badges */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          <span className="text-xs u-text-text-muted font-medium shrink-0">Presets:</span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                playSound('click', soundEnabled);
                addExpression(p.expr);
              }}
              className="calc-btn px-2.5 py-1 u-bg-card-bg text-xs u-text-text-muted u-htext-text-accent shrink-0"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs u-text-text-muted">
          <span>
            Expressions ({expressions.length}/{MAX_EXPRESSIONS}, max {MAX_EXPRESSION_LENGTH} chars)
          </span>
          {error && (
            <span role="alert" className="text-xs text-rose-400 font-semibold">
              {error}
            </span>
          )}
        </div>

        {expressions.length > 0 && (
          <ul className="flex flex-col gap-1.5" aria-label="Plotted expressions">
            {expressions.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg u-bg-btn-num-bg border u-border-card-border text-xs font-mono"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="u-text-text-main truncate">{item.raw}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.raw}`}
                  className="u-text-text-muted hover:text-rose-400 p-0.5 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Interactive Canvas */}
      <div
        className="glass-card w-full h-[420px] overflow-hidden relative"
        style={{ height: '420px' }}
      >
        <canvas
          ref={canvasRef}
          data-testid="grapher-canvas"
          data-scale={scale}
          className="w-full h-full block cursor-crosshair"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
};
