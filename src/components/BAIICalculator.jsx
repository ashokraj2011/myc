import { useEffect, useRef, useState } from 'react';
import { evaluateExpression, formatNumber } from '../utils/evaluator';
import { playSound } from '../utils/audio';
import { FinancialCalculator } from './FinancialCalculator';

const KEY_ROWS = [
  [
    { label: 'QUIT', action: 'clear' },
    { label: 'SET', sub: 'ENTER', action: 'equals' },
    { label: 'DEL', sub: '↑', action: 'backspace' },
    { label: 'INS', sub: '↓', action: 'noop' },
    { label: 'ON|OFF', action: 'clear' },
  ],
  [
    { label: '2ND', action: 'second' },
    { label: 'CF', action: 'finance-cashflow' },
    { label: 'NPV', action: 'finance-cashflow' },
    { label: 'IRR', action: 'finance-cashflow' },
    { label: '→', action: 'backspace' },
  ],
  [
    { label: 'N', action: 'finance-tvm' },
    { label: 'I/Y', action: 'finance-tvm' },
    { label: 'PV', action: 'finance-tvm' },
    { label: 'PMT', action: 'finance-tvm' },
    { label: 'FV', action: 'finance-tvm' },
  ],
  [
    { label: '%', action: 'percent' },
    { label: '√x', action: 'sqrt', sub: 'HYP' },
    { label: 'x²', action: 'square', sub: 'COS' },
    { label: '1/x', action: 'reciprocal', sub: 'TAN' },
    { label: '÷', action: 'operator' },
  ],
  [
    { label: 'INV', action: 'second', sub: 'eˣ' },
    { label: 'SIN', action: 'sin', sub: 'DATA' },
    { label: 'COS', action: 'cos', sub: 'STAT' },
    { label: 'TAN', action: 'tan', sub: 'BOND' },
    { label: 'yˣ', action: 'power', sub: 'nPr' },
  ],
  [
    { label: 'LN', action: 'ln', sub: 'ROUND' },
    { label: '7', action: 'digit', sub: 'DEPR' },
    { label: '8', action: 'digit', sub: 'ICONV' },
    { label: '9', action: 'digit', sub: 'PROFIT' },
    { label: '×', action: 'operator' },
  ],
  [
    { label: 'STO', action: 'store', sub: 'K' },
    { label: '4', action: 'digit', sub: 'DEPR' },
    { label: '5', action: 'digit', sub: 'Δ%' },
    { label: '6', action: 'digit', sub: 'BRKEVN' },
    { label: '−', action: 'operator' },
  ],
  [
    { label: 'RCL', action: 'recall', sub: 'CLR WORK' },
    { label: '1', action: 'digit', sub: 'DATE' },
    { label: '2', action: 'digit', sub: 'ICONV' },
    { label: '3', action: 'digit', sub: 'PROFIT' },
    { label: '+', action: 'operator', sub: 'nCr' },
  ],
  [
    { label: 'CE/C', action: 'clear' },
    { label: '0', action: 'digit', sub: 'MEM' },
    { label: '.', action: 'digit', sub: 'FORMAT' },
    { label: '±', action: 'negate', sub: 'RESET' },
    { label: '=', action: 'equals', sub: 'ANS' },
  ],
];

const FINANCE_ACTIONS = {
  N: 'tvm',
  'I/Y': 'tvm',
  PV: 'tvm',
  PMT: 'tvm',
  FV: 'tvm',
  CF: 'cashflow',
  NPV: 'cashflow',
  IRR: 'cashflow',
  DEPR: 'depreciation',
  BRKEVN: 'breakeven',
  DATE: 'date',
  STAT: 'statistics',
  BOND: 'bond',
  PROFIT: 'breakeven',
};

// @clause:BS-CALC:REQ-001 BA II Plus-style calculator surface.
// @clause:BS-CALC:REQ-002 Numeric entry and arithmetic.
// @clause:BS-CALC:REQ-003 Scientific and shifted controls.
// @clause:BS-CALC:REQ-004 Financial and data workflows.
export const BAIICalculator = ({ soundEnabled, onOpenFinancial }) => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('0');
  const [angleUnit, setAngleUnit] = useState('DEG');
  const [second, setSecond] = useState(false);
  const [hyperbolic, setHyperbolic] = useState(false);
  const [memory, setMemory] = useState(0);
  const [financeTab, setFinanceTab] = useState(null);
  const [combinatorial, setCombinatorial] = useState(null);
  const pressRef = useRef(null);

  const append = (value) => {
    setExpression((current) => (current === '0' ? value : `${current}${value}`));
  };

  const currentValue = () => {
    if (expression.trim()) {
      const evaluated = evaluateExpression(expression, angleUnit);
      if (evaluated.error || typeof evaluated.rawResult !== 'number') return null;
      return evaluated.rawResult;
    }
    const parsed = Number(result.replace(/,/g, ''));
    return Number.isFinite(parsed) ? parsed : null;
  };

  const showValue = (value) => {
    const evaluated = evaluateExpression(String(value), angleUnit);
    setExpression('');
    setResult(evaluated.error ? 'Error' : evaluated.result);
  };

  const press = (key) => {
    playSound(key.action === 'clear' ? 'clear' : key.action === 'equals' ? 'equals' : 'digit', soundEnabled);
    const financeKey = FINANCE_ACTIONS[key.label] || (second && FINANCE_ACTIONS[key.sub]);
    if (financeKey) {
      setFinanceTab(financeKey);
      setSecond(false);
      return;
    }

    switch (key.action) {
      case 'digit':
        if (second && key.sub && FINANCE_ACTIONS[key.sub]) {
          setFinanceTab(FINANCE_ACTIONS[key.sub]);
          setSecond(false);
        } else {
          append(key.label);
          setSecond(false);
        }
        break;
      case 'operator':
        setExpression((current) => `${current.trim() ? current : result.replace(/,/g, '')} ${key.label} `);
        setSecond(false);
        break;
      case 'equals': {
        if (combinatorial) {
          const secondValue = Number(expression.trim());
          const n = combinatorial.n;
          const k = secondValue;
          const factorial = (value) => {
            let total = 1;
            for (let factor = 2; factor <= value; factor += 1) total *= factor;
            return total;
          };
          if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || n < k) {
            setResult('Error');
          } else {
            const resultValue = combinatorial.type === 'permutations'
              ? factorial(n) / factorial(n - k)
              : factorial(n) / (factorial(k) * factorial(n - k));
            setResult(formatNumber(resultValue));
          }
          setExpression('');
          setCombinatorial(null);
          setSecond(false);
          break;
        }
        const evaluated = evaluateExpression(expression, angleUnit);
        setResult(evaluated.result);
        setExpression('');
        setSecond(false);
        break;
      }
      case 'clear':
        setExpression('');
        setResult('0');
        setSecond(false);
        break;
      case 'backspace':
        setExpression((current) => current.slice(0, -1));
        break;
      case 'second':
        setSecond((current) => !current);
        break;
      case 'percent':
        append('%');
        break;
      case 'negate': {
        const value = currentValue();
        if (value !== null) showValue(-value);
        break;
      }
      case 'sqrt':
      case 'square':
      case 'reciprocal':
      case 'sin':
      case 'cos':
      case 'tan':
      case 'ln': {
        const value = currentValue();
        if (value === null) break;
        const operation = second
          ? { sin: 'asin', cos: 'acos', tan: 'atan', ln: 'exp', sqrt: 'square', square: 'sqrt', reciprocal: 'reciprocal', log: 'pow10' }[key.action]
          : null;
        const fn = operation || (
          hyperbolic && ['sin', 'cos', 'tan'].includes(key.action)
            ? `${key.action}h`
            : { sqrt: 'sqrt', sin: 'sin', cos: 'cos', tan: 'tan', ln: 'log' }[key.action]
        );
        const input = second && key.action === 'sqrt'
          ? `(${value})^2`
          : second && key.action === 'square'
            ? `sqrt(${value})`
            : key.action === 'square'
              ? `(${value})^2`
              : key.action === 'reciprocal'
                ? `1/(${value})`
                : `${fn}(${value})`;
        const evaluated = evaluateExpression(input, angleUnit);
        setResult(evaluated.result);
        setExpression('');
        setSecond(false);
        break;
      }
      case 'power':
        if (second) {
          const value = currentValue();
          if (value !== null) {
            setCombinatorial({ n: value, type: 'permutations' });
            setExpression('');
          }
        } else {
          append(' ^ ');
        }
        setSecond(false);
        break;
      case 'combinations': {
        const value = currentValue();
        if (value !== null) {
          setCombinatorial({ n: value, type: 'combinations' });
          setExpression('');
        }
        setSecond(false);
        break;
      }
      case 'store': {
        const value = currentValue();
        if (value !== null) setMemory(value);
        break;
      }
      case 'recall':
        append(String(memory));
        break;
      case 'memory':
        if (key.type === 'MC') setMemory(0);
        else if (key.type === 'MR') append(String(memory));
        else {
          const value = currentValue();
          if (value !== null) setMemory((stored) => stored + (key.type === 'M+' ? value : -value));
        }
        break;
      case 'finance':
        onOpenFinancial?.();
        break;
      case 'toggle-angle':
        setAngleUnit((current) => (current === 'DEG' ? 'RAD' : 'DEG'));
        break;
      case 'hyperbolic':
        setHyperbolic((current) => !current);
        break;
      case 'noop':
        break;
      default:
        break;
    }
  };
  useEffect(() => {
    pressRef.current = press;
  });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(event.target.tagName)) return;
      const key = event.key;
      if (/^[0-9.]$/.test(key)) {
        pressRef.current({ label: key, action: 'digit' });
      } else if (['+', '-', '*', '/'].includes(key)) {
        event.preventDefault();
        pressRef.current({ label: key === '*' ? '×' : key === '/' ? '÷' : key, action: 'operator' });
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        pressRef.current({ action: 'equals' });
      } else if (key === 'Backspace') {
        pressRef.current({ action: 'backspace' });
      } else if (key === 'Escape') {
        pressRef.current({ action: 'clear' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="baii-shell" aria-label="BA II Plus calculator">
      <header className="baii-brand">
        <div className="baii-brand-name">BA II <i>Plus</i></div>
        <div className="baii-brand-maker">TEXAS INSTRUMENTS</div>
        <div className="baii-display" aria-live="polite">
          <div className="baii-status">
            <button type="button" onClick={() => press({ action: 'toggle-angle' })}>{angleUnit}</button>
            <button type="button" onClick={() => press({ action: 'hyperbolic' })}>{hyperbolic ? 'HYP' : '2nd'}</button>
            {memory !== 0 && <span>M</span>}
          </div>
          <div className="baii-expression">{expression || '\u00a0'}</div>
          <output className="baii-result" aria-label="Calculator result">{result || '0'}</output>
        </div>
        <div className="baii-model-label">BUSINESS ANALYST</div>
      </header>

      {financeTab ? (
        <div className="baii-finance">
          <button type="button" className="baii-back" onClick={() => setFinanceTab(null)}>← Calculator</button>
          <FinancialCalculator key={financeTab} soundEnabled={soundEnabled} initialTab={financeTab} />
        </div>
      ) : (
        <>
          <div className="baii-memory-strip" aria-label="Memory controls">
            {['MC', 'MR', 'M+', 'M-'].map((type) => (
              <button
                type="button"
                key={type}
                aria-label={type}
                onClick={() => press({ action: 'memory', type })}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="baii-keypad">
          {KEY_ROWS.flatMap((row, rowIndex) =>
            row.map((key, keyIndex) => {
              const isNumber = /^\d$/.test(key.label) || key.label === '.';
              const isShifted = second && key.sub;
              const shiftedAction = FINANCE_ACTIONS[key.sub]
                ? 'finance'
                : key.sub === 'nCr'
                  ? 'combinations'
                  : key.sub === 'nPr'
                    ? 'power'
                    : key.action;
              return (
                <button
                  type="button"
                  key={`${rowIndex}-${keyIndex}`}
                  className={`baii-key calc-btn ${isNumber ? 'baii-number' : ''} ${key.action === 'equals' ? 'baii-equals' : ''} ${second && key.label === '2ND' ? 'baii-active' : ''}`}
                  aria-label={isShifted ? key.sub : key.label === 'CE/C' ? 'AC' : key.label}
                  onClick={() => press(isShifted ? { ...key, label: key.sub, action: shiftedAction } : key)}
                >
                  {key.sub && <small>{key.sub}</small>}
                  <span>{key.label}</span>
                </button>
              );
            })
          )}
            <button type="button" className="baii-key baii-key-hyp" onClick={() => press({ action: 'hyperbolic' })}>HYP</button>
            <button type="button" className="baii-key baii-key-finance" onClick={() => press({ action: 'finance' })}>FINANCIAL</button>
          </div>
        </>
      )}
    </section>
  );
};
