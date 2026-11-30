import React, { useState, useEffect, useRef } from 'react';
import * as math from 'mathjs';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { playSound } from '../utils/audio';

const PRESETS = [
  { label: 'sin(x)', expr: 'sin(x)' },
  { label: 'x²', expr: 'x^2 - 4' },
  { label: 'cos(x) * x', expr: 'cos(x) * x' },
  { label: 'tan(x)', expr: 'tan(x)' },
  { label: 'Damped Sine', expr: 'exp(-0.2*x) * sin(3*x)' },
];

const CIRCLE_PATTERN = /^x\s*\^\s*2\s*\+\s*y\s*\^\s*2\s*=\s*([0-9]+(?:\.[0-9]+)?)$/i;
const CIRCLE_GRAPH_MARGIN_UNITS = 15;

/**
 * Calculates equal-axis canvas geometry for the approved initial graph ranges.
 * @param {number} width Canvas width in CSS pixels.
 * @param {number} height Canvas height in CSS pixels.
 * @param {number} zoom Zoom multiplier.
 * @param {{x: number, y: number}} offset Canvas pan offset.
 * @returns {{scaleX: number, scaleY: number, centerX: number, centerY: number, xMin: number, xMax: number, yMin: number, yMax: number}} Graph geometry.
 */
export const getGraphGeometry = (width, height, zoom = 1, offset = { x: 0, y: 0 }) => {
  // Keep a 12-unit-tall circle clear of the canvas edge while preserving equal X/Y scale.
  const unitScale = Math.min(width / 24, height / CIRCLE_GRAPH_MARGIN_UNITS) * zoom;
  return {
    scaleX: unitScale,
    scaleY: unitScale,
    centerX: width / 2 + offset.x,
    centerY: height / 2 + offset.y,
    xMin: -10,
    xMax: 10,
    yMin: -5,
    yMax: 5,
  };
};

// @clause:ASH-ASHOK:REQ-001 The canvas grid and axes use the approved -10 through 10 and -5 through 5 ranges.
// @clause:ASH-ASHOK:REQ-002 The expression input compiles and redraws each valid entered algebraic expression.
// @clause:ASH-ASHOK:REQ-003 The implicit circle pattern renders a parametric circle centered at the origin.
// @clause:ASH-ASHOK:REQ-004 Added expressions accumulate in the equations list instead of replacing previous curves.
// @clause:ASH-ASHOK:REQ-005 The graph input and controls remain keyboard-operable in a desktop browser.
// @clause:ASH-ASHOK:REQ-006 The canvas resizes and redraws when the browser viewport changes.
// @clause:ASH-ASHOK:REQ-007 Entered y=x and y=x^2 expressions are compiled and plotted as standard curves.

/**
 * Renders the interactive graph canvas and expression controls.
 * @param {{soundEnabled: boolean}} props Component settings.
 * @returns {JSX.Element} The graph plotter interface.
 */
export const FunctionGrapher = ({ soundEnabled }) => {
  const [equation, setEquation] = useState('');
  const [equations, setEquations] = useState([]);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [error, setError] = useState(null);
  const [resizeVersion, setResizeVersion] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setResizeVersion((version) => version + 1);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    ctx.fillStyle = '#050a14';
    ctx.fillRect(0, 0, width, height);

    const { scaleX, scaleY, centerX, centerY, xMin, xMax, yMin, yMax } =
      getGraphGeometry(width, height, scale, offset);
    canvas.dataset.gridXMin = String(xMin);
    canvas.dataset.gridXMax = String(xMax);
    canvas.dataset.gridYMin = String(yMin);
    canvas.dataset.gridYMax = String(yMax);
    canvas.dataset.unitScale = String(scaleX);
    canvas.dataset.equalAxisScale = String(scaleX === scaleY);
    delete canvas.dataset.circleCenter;
    delete canvas.dataset.circleRadius;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;

    for (let x = -10; x <= 10; x++) {
      const px = centerX + x * scaleX;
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

    for (let y = -5; y <= 5; y++) {
      const py = centerY - y * scaleY;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();
      if (y !== 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = '10px monospace';
        ctx.fillText(y.toString(), centerX + 4, py - 2);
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

    setError(null);
    const colors = ['#ec4899', '#22d3ee', '#a3e635', '#f97316', '#a78bfa'];

    equations.forEach((expression, expressionIndex) => {
      ctx.strokeStyle = colors[expressionIndex % colors.length];
      ctx.lineWidth = 2.5;

      const circleMatch = expression.match(CIRCLE_PATTERN);
      if (circleMatch) {
        const radiusSquared = Number(circleMatch[1]);
        const radius = Math.sqrt(radiusSquared);
        canvas.dataset.circleCenter = '0,0';
        canvas.dataset.circleRadius = String(radius);
        ctx.beginPath();
        const segments = 720;
        for (let segment = 0; segment <= segments; segment++) {
          const angle = (segment / segments) * Math.PI * 2;
          const xValue = Math.cos(angle) * radius;
          const yValue = Math.sin(angle) * radius;
          const px = centerX + xValue * scaleX;
          const py = centerY - yValue * scaleY;
          if (segment === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        return;
      }

      try {
        const explicitMatch = expression.match(/^y\s*=\s*(.+)$/i);
        const compiled = math.compile(explicitMatch ? explicitMatch[1] : expression);
        ctx.beginPath();
        let isDrawing = false;

        for (let px = 0; px <= width; px += 2) {
          const xValue = (px - centerX) / scaleX;
          try {
            const yValue = compiled.evaluate({ x: xValue });
            if (typeof yValue === 'number' && !isNaN(yValue) && isFinite(yValue)) {
              const py = centerY - yValue * scaleY;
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
      } catch {
        setError('Invalid function syntax');
      }
    });
  }, [equations, scale, offset, resizeVersion]);

  const addEquation = (expression) => {
    const trimmed = expression.trim();
    if (!trimmed) return;
    setEquations((current) => (
      current.includes(trimmed) ? current : [...current, trimmed]
    ));
  };

  return (
    <div className="w-full flex flex-col gap-4 animate-fade-in p-1">
      <div className="glass-card p-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex-1 flex items-center u-bg-btn-num-bg border u-border-card-border rounded-xl px-3 py-2 font-mono">
            <span className="u-text-text-accent font-bold mr-2 text-sm">f(x) =</span>
            <input
              type="text"
              aria-label="Graph expression"
              value={equation}
              onChange={(event) => setEquation(event.target.value)}
              onKeyDown={(event) => {
                if (event.repeat) return;
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addEquation(equation);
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
                setScale((value) => Math.min(value * 1.25, 4));
              }}
              title="Zoom In"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                playSound('click', soundEnabled);
                setScale((value) => Math.max(value / 1.25, 0.25));
              }}
              title="Zoom Out"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                playSound('click', soundEnabled);
                setScale(1);
                setOffset({ x: 0, y: 0 });
              }}
              title="Reset View"
              className="calc-btn p-2 u-bg-btn-func-bg u-text-text-main u-hbg-btn-func-hover"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          <span className="text-xs u-text-text-muted font-medium shrink-0">Presets:</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                playSound('click', soundEnabled);
                setEquation(preset.expr);
                addEquation(preset.expr);
              }}
              className="calc-btn px-2.5 py-1 u-bg-card-bg text-xs u-text-text-muted u-htext-text-accent shrink-0"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {equations.length > 0 && (
          <div className="text-xs u-text-text-muted" aria-label="Plotted expressions">
            {equations.join(' · ')}
          </div>
        )}
        {error && <span className="text-xs text-rose-400 font-semibold">{error}</span>}
      </div>

      <div className="glass-card w-full h-[280px] overflow-hidden relative">
        <canvas aria-label="Graph canvas" ref={canvasRef} className="w-full h-full block cursor-crosshair" />
      </div>
    </div>
  );
};
