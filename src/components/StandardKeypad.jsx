import React from 'react';
import { playSound } from '../utils/audio';

// @clause:xy-story:REQ-001 screenshot-inspired financial keypad layout
// @clause:xy-story:REQ-002 arithmetic, enter, clear, and delete controls
// @clause:xy-story:REQ-003 financial and scientific key controls
const KEYS = [
  { label: 'CPT', legend: 'QUIT', action: 'equals' },
  { label: 'ENTER', legend: 'SET', action: 'equals' },
  { label: '↑', legend: 'DEL', action: 'backspace' },
  { label: '↓', legend: 'INS', action: 'financial' },
  { label: 'ON/OFF', action: 'financial' },
  { label: '2nd', legend: 'xP/Y', action: 'financial' },
  { label: 'CF', legend: 'P/Y', action: 'financial' },
  { label: 'NPV', legend: 'AMORT', action: 'financial' },
  { label: 'IRR', legend: 'BGN', action: 'financial' },
  { label: '→', legend: 'CLR TVM', action: 'financial' },
  { label: 'N', legend: 'K', action: 'financial' },
  { label: 'I/Y', legend: 'DEPR', action: 'financial' },
  { label: 'PV', legend: 'Δ%', action: 'financial' },
  { label: 'PMT', legend: 'BRKEVN', action: 'financial' },
  { label: 'FV', legend: 'RAND', action: 'financial' },
  { label: '%', legend: 'HYP', action: 'percent' },
  { label: '√x', legend: 'SIN', action: 'function', token: 'sqrt(' },
  { label: 'x²', legend: 'COS', action: 'function', token: '^2' },
  { label: '1/x', legend: 'TAN', action: 'function', token: '^(-1)' },
  { label: '÷', action: 'operator', token: '÷' },
  { label: 'INV', legend: 'eˣ', action: 'financial' },
  { label: '(', legend: 'DATA', action: 'function', token: '(' },
  { label: ')', legend: 'STAT', action: 'function', token: ')' },
  { label: 'yˣ', legend: 'BOND', action: 'operator', token: '^' },
  { label: '×', legend: 'nPr', action: 'operator', token: '×' },
  { label: 'LN', legend: 'ROUND', action: 'function', token: 'log(' },
  { label: '7', action: 'digit', token: '7' },
  { label: '8', action: 'digit', token: '8' },
  { label: '9', action: 'digit', token: '9' },
  { label: '−', legend: 'nCr', action: 'operator', token: '-' },
  { label: 'STO', legend: 'DEPR', action: 'financial' },
  { label: '4', action: 'digit', token: '4' },
  { label: '5', action: 'digit', token: '5' },
  { label: '6', action: 'digit', token: '6' },
  { label: '+', legend: 'ANS', action: 'operator', token: '+' },
  { label: 'RCL', legend: 'DATE', action: 'financial' },
  { label: '1', action: 'digit', token: '1' },
  { label: '2', action: 'digit', token: '2' },
  { label: '3', action: 'digit', token: '3' },
  { label: '=', action: 'equals' },
  { label: 'CE/C', legend: 'CLR WORK', action: 'clear' },
  { label: '0', action: 'digit', token: '0' },
  { label: '.', action: 'digit', token: '.' },
  { label: '+/−', action: 'negate' },
  { label: 'AC', action: 'clear' },
];

export const StandardKeypad = ({
  onDigit,
  onOperator,
  onEquals,
  onClear,
  onBackspace,
  onNegate,
  onPercent,
  onMemory,
  onFinancialKey,
  secondMode,
  onSecondToggle,
  powered,
  soundEnabled,
}) => {
  const activate = (key) => {
    if (!powered && key.label !== 'ON/OFF') return;
    if (key.label === '2nd') {
      onSecondToggle(!secondMode);
      return;
    }
    if (secondMode && key.legend) {
      onFinancialKey?.(key.legend);
      onSecondToggle(false);
      return;
    }
    playSound(key.action === 'clear' ? 'clear' : 'digit', soundEnabled);
    switch (key.action) {
      case 'digit':
        onDigit(key.token);
        break;
      case 'operator':
        onOperator(key.token);
        break;
      case 'equals':
        onEquals();
        break;
      case 'clear':
        onClear();
        break;
      case 'backspace':
        onBackspace();
        break;
      case 'negate':
        onNegate();
        break;
      case 'percent':
        onPercent();
        break;
      case 'function':
        onDigit(key.token);
        break;
      case 'financial':
        onFinancialKey?.(key.label);
        break;
      default:
        break;
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="memory-strip">
        {['MC', 'MR', 'M+', 'M-'].map((memory) => (
          <button
            key={memory}
            onClick={() => {
              playSound('mode', soundEnabled);
              onMemory(memory);
            }}
            className="calc-btn u-bg-btn-func-bg u-text-btn-func-text u-hbg-btn-func-hover font-semibold"
            aria-label={`Memory ${memory}`}
          >
            {memory}
          </button>
        ))}
      </div>
      <div className="business-key-grid">
        {KEYS.map((key) => (
          <div className="business-key" key={`${key.label}-${key.legend || ''}`}>
            {key.legend && <span className="business-key-legend">{key.legend}</span>}
            <button
              type="button"
              onClick={() => activate(key)}
              aria-label={key.label}
              className={`calc-btn ${
                key.action === 'digit'
                  ? 'u-bg-btn-num-bg u-text-btn-num-text u-hbg-btn-num-hover'
                  : key.action === 'equals'
                    ? 'u-bg-btn-eq-bg u-text-btn-eq-text u-hbg-btn-eq-hover'
                    : ['+', '−', '×', '÷'].includes(key.label)
                      ? 'u-bg-btn-op-bg u-text-btn-op-text u-hbg-btn-op-hover'
                      : 'u-bg-btn-func-bg u-text-btn-func-text u-hbg-btn-func-hover'
              }`}
            >
              {key.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
