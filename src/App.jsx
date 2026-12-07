import { useState } from 'react';
import './App.css';

const keypadRows = [
  ['QUIT', 'SET', 'DEL', 'INS'],
  ['CPT', 'ENTER', 'UP', 'DOWN', 'ON/OFF'],
  ['2ND', 'CF', 'NPV', 'IRR', 'RIGHT'],
  ['xP/Y', 'P/Y', 'AMORT', 'BGN', 'CLR TVM'],
  ['N', 'I/Y', 'PV', 'PMT', 'FV'],
  ['K', '%', 'SQRT', 'x2', '1/x'],
  ['HYP', 'SIN', 'COS', 'TAN', 'DIV'],
  ['INV', '(', ')', 'Yx', 'TIMES'],
  ['ex', 'DATA', 'STAT', 'BOND', 'nPr'],
  ['LN', '7', '8', '9', 'MINUS'],
  ['ROUND', '4', '5', '6', 'nCr'],
  ['STO', '1', '2', '3', 'PLUS'],
  ['RCL', '0', 'DOT', '+-', 'EQUALS'],
];

function keyStyle(code) {
  if (/^\d$/.test(code) || code === 'DOT') return 'number';
  if (code === '2ND' || code === 'FV') return 'gold';
  if (['DIV', 'TIMES', 'MINUS', 'nPr', 'nCr', 'PLUS', 'EQUALS'].includes(code)) return 'operator';
  if (['N', 'I/Y', 'PV', 'PMT'].includes(code)) return 'white';
  if (['K', '%', 'SQRT', 'x2', '1/x', 'HYP', 'SIN', 'COS', 'TAN', 'INV', '(', ')', 'Yx', 'ex', 'DATA', 'STAT', 'BOND', 'LN', 'ROUND', 'STO', 'RCL', 'UP', 'DOWN', 'RIGHT'].includes(code)) return 'small';
  if (code === 'ENTER') return 'wide';
  return 'normal';
}

function labelFor(code) {
  const labels = {
    SQRT: '√x', x2: 'x²', DIV: '÷', TIMES: '×', MINUS: '−',
    PLUS: '+', DOT: '.', EQUALS: '=', RIGHT: '→', UP: '↑', DOWN: '↓',
  };
  return labels[code] || code;
}

export default function App() {
  const [display, setDisplay] = useState('PV = 123456.7890');
  const [active, setActive] = useState('');

  const handleKey = (code) => {
    setActive(code);
    if (/^\d$/.test(code)) {
      setDisplay((current) => current === '0' ? code : `${current}${code}`);
    } else if (code === 'DOT') {
      setDisplay((current) => `${current}.`);
    } else if (code === 'CPT') {
      setDisplay((current) => current.includes('PV') ? 'PV = 123456.7890' : 'PV = 123456.7890');
    } else if (code === 'EQUALS') {
      setDisplay((current) => current.replace(/\./g, '.'));
    } else {
      setDisplay((current) => `${current} ${labelFor(code)}`);
    }
  };

  return (
    <main className="ba2-page">
      <section className="ba2-case" aria-label="Texas Instruments BA II Plus calculator">
        {/* @clause:CX-SYOTY:REQ-001 */}
        <header className="ba2-header">
          <div className="brand-main">BA II <span>Plus</span></div>
          <div className="brand-sub"><b>▧</b> TEXAS INSTRUMENTS</div>
        </header>

        {/* @clause:CX-SYOTY:REQ-001 @clause:CX-SYOTY:AC-001 */}
        <div className="ba2-display" aria-live="polite">
          <div className="display-modes"><span>2nd INV HYP</span><span>ENTER</span><span>INS BGN RAD</span></div>
          <div className="display-value" data-testid="calculator-display">{display}</div>
        </div>

        {/* @clause:CX-SYOTY:REQ-002 @clause:CX-SYOTY:REQ-003 @clause:CX-SYOTY:AC-002 */}
        <div className="ba2-keypad">
          {keypadRows.map((row, rowIndex) => (
            <div className="key-row" key={rowIndex}>
              {row.map((code) => (
                <button
                  type="button"
                  className={`ba2-key ${keyStyle(code)} ${active === code ? 'active' : ''}`}
                  key={code}
                  aria-label={labelFor(code)}
                  onClick={() => handleKey(code)}
                >
                  {labelFor(code)}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="ba2-foot" aria-hidden="true">BUSINESS ANALYST</div>
      </section>
    </main>
  );
}
