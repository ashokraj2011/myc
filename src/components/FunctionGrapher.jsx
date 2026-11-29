import React, { useState, useEffect, useRef } from 'react';
import * as math from 'mathjs';
import { ZoomIn, ZoomOut, RotateCcw, Settings } from 'lucide-react';
import { playSound } from '../utils/audio';

// @clause:V1-STORY:REQ-001 rationale: expression entry and arbitrary-function canvas plotting
// @clause:V1-STORY:REQ-002 rationale: implicit radius-6 circle rendering
// @clause:V1-STORY:REQ-003 rationale: grid and axes remain visible
// @clause:V1-STORY:REQ-004 rationale: pan, zoom, reset, and plot settings controls
// @clause:V1-STORY:CON-002 rationale: invalid expressions preserve the last valid plot
// @clause:V1-STORY:AC-001 rationale: valid expressions retain the visible grid and axes
const PRESETS = [
  { label: 'sin(x)', expr: 'sin(x)' },
  { label: 'x²', expr: 'x^2 - 4' },
  { label: 'cos(x) * x', expr: 'cos(x) * x' },
  { label: 'tan(x)', expr: 'tan(x)' },
  { label: 'Damped Sine', expr: 'exp(-0.2*x) * sin(3*x)' },
];

export const FunctionGrapher = ({ soundEnabled }) => {
  const [equation, setEquation] = useState('sin(x)');
  const [scale, setScale] = useState(40); // Pixels per unit
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [error, setError] = useState(null);
  const [showGrid, setShowGrid] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  // Render canvas graph whenever equation, scale, offset, or grid settings change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const normalizedEquation = equation.replace(/\s/g, '');
    const circleMatch = normalizedEquation.match(/^x\^2\+y\^2=(\d+(?:\.\d+)?)$/);
    let compiled = null;

    if (!circleMatch) {
      try {
        compiled = math.compile(equation);
        compiled.evaluate({ x: 0 });
      } catch (err) {
        setError('Invalid function syntax');
        return;
      }
    }

    setError(null);

    const ctx = canvas.getContext('2d');
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    ctx.fillStyle = '#050a14';
    ctx.fillRect(0, 0, width, height);

    const centerX = width / 2 + offset.x;
    const centerY = height / 2 + offset.y;

    if (showGrid) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;

      const startX = Math.floor(-centerX / scale);
      const endX = Math.ceil((width - centerX) / scale);
      for (let x = startX; x <= endX; x++) {
        const px = centerX + x * scale;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
        ctx.stroke();

        if (x !== 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.font = '10px monospace';
          ctx.fillText(x.toString(), px + 2, centerY + 12);
        }
      }

      const startY = Math.floor(-centerY / scale);
      const endY = Math.ceil((height - centerY) / scale);
      for (let y = startY; y <= endY; y++) {
        const py = centerY + y * scale;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
        ctx.stroke();

        if (y !== 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.font = '10px monospace';
          ctx.fillText((-y).toString(), centerX + 4, py - 2);
        }
      }
    }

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

    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 2.5;

    if (circleMatch) {
      const circleRadius = Math.sqrt(Number(circleMatch[1]));
      ctx.beginPath();
      for (let angle = 0; angle <= Math.PI * 2; angle += Math.PI / 180) {
        const px = centerX + circleRadius * scale * Math.cos(angle);
        const py = centerY - circleRadius * scale * Math.sin(angle);
        if (angle === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    } else {
      ctx.beginPath();
      let isDrawing = false;
      const step = 2;

      for (let px = 0; px <= width; px += step) {
        const xVal = (px - centerX) / scale;
        try {
          const yVal = compiled.evaluate({ x: xVal });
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
        } catch (e) {
          isDrawing = false;
        }
      }
      ctx.stroke();
    }
    canvas.dataset.renderedEquation = equation;
    canvas.dataset.renderedCircle = circleMatch ? 'true' : 'false';
  }, [equation, scale, offset, showGrid]);

  return (
    <div className="w-full flex flex-col gap-4 animate-fade-in p-1">
      {/* Controls & Input */}
      <div className="glass-card p-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex-1 flex items-center u-bg-btn-num-bg border u-border-card-border rounded-xl px-3 py-2 font-mono">
            <span className="u-text-text-accent font-bold mr-2 text-sm">f(x) =</span>
            <input
              type="text"
              value={equation}
              onChange={(event) => {
                const nextEquation = event.target.value;
                setEquation(nextEquation);
                const circleMatch = nextEquation.replace(/\s/g, '').match(/^x\^2\+y\^2=(\d+(?:\.\d+)?)$/);
                const canvas = canvasRef.current;
                if (!circleMatch || !canvas) return;

                const radius = Math.sqrt(Number(circleMatch[1]));
                const availableRadius = Math.min(canvas.clientWidth, canvas.clientHeight) / 2 - 20;
                if (radius > 0 && availableRadius > 0) {
                  setScale((currentScale) => Math.min(currentScale, Math.max(1, availableRadius / radius)));
                }
              }}
              placeholder="e.g. sin(x)"
              className="bg-transparent border-none outline-none u-text-text-main w-full text-sm font-semibold"
            />
          </div>

          <div className="flex items-center gap-1.5 justify-end">
            <button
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
              onClick={() => {
                playSound('click', soundEnabled);
                setScale(40);
                setOffset({ x: 0, y: 0 });
              }}
              title="Reset View"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                playSound('click', soundEnabled);
                setSettingsOpen((open) => !open);
              }}
              title="Plot Settings"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-xs u-text-text-muted">
          To draw a circle centered at the origin, enter <code>x^2 + y^2 = 36</code> (radius 6).
        </p>

        {settingsOpen && (
          <label className="flex items-center gap-2 text-xs u-text-text-main">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(event) => setShowGrid(event.target.checked)}
            />
            Show grid
          </label>
        )}

        {/* Preset Badges */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          <span className="text-xs u-text-text-muted font-medium shrink-0">Presets:</span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => {
                playSound('click', soundEnabled);
                setEquation(p.expr);
              }}
              className="calc-btn px-2.5 py-1 u-bg-card-bg text-xs u-text-text-muted u-htext-text-accent shrink-0"
            >
              {p.label}
            </button>
          ))}
        </div>

        {error && <span className="text-xs text-rose-400 font-semibold">{error}</span>}
      </div>

      {/* Interactive Canvas */}
      <div className="glass-card w-full h-[280px] overflow-hidden relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-crosshair"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            dragRef.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerMove={(event) => {
            if (!dragRef.current) return;
            const dx = event.clientX - dragRef.current.x;
            const dy = event.clientY - dragRef.current.y;
            dragRef.current = { x: event.clientX, y: event.clientY };
            setOffset((current) => ({ x: current.x + dx, y: current.y + dy }));
          }}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerCancel={() => {
            dragRef.current = null;
          }}
        />
      </div>
    </div>
  );
};
