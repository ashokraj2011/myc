import { useState } from 'react';
import { FinancialKeypad } from './FinancialKeypad';
import { evaluateExpression, formatNumber } from '../utils/evaluator';
import { solveTVM, TVM_FIELDS } from '../utils/financialCalculator';

const emptyValues = () => ({
  N: null,
  'I/Y': null,
  PV: null,
  PMT: null,
  FV: null,
  begin: false,
});

const readDisplay = (display) => {
  const value = Number(display.replace(/,/g, ''));
  return Number.isFinite(value) ? value : null;
};

// @clause:after-fial:REQ-001 Renders the browser calculator surface modeled on DOC-001.
// @clause:after-fial:REQ-002 Routes key input to arithmetic and TVM calculation state.
export const FinancialCalculator = () => {
  const [values, setValues] = useState(emptyValues);
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [selectedField, setSelectedField] = useState('N');
  const [startEntry, setStartEntry] = useState(true);
  const [computeNext, setComputeNext] = useState(false);

  const enterDigit = (digit) => {
    if (startEntry || display === 'Error') {
      setDisplay(digit === '.' ? '0.' : digit);
      setStartEntry(false);
      return;
    }
    if (digit === '.' && display.includes('.')) return;
    setDisplay(display === '0' && digit !== '.' ? digit : `${display}${digit}`);
  };

  const applyField = (field) => {
    setSelectedField(field);
    if (computeNext) {
      const result = solveTVM(values, field);
      setComputeNext(false);
      setExpression(`CPT ${field}`);
      setStartEntry(true);
      if (result === null || !Number.isFinite(result)) {
        setDisplay('Error');
        return;
      }
      setValues((current) => ({ ...current, [field]: result }));
      setDisplay(formatNumber(result));
      return;
    }

    const entered = readDisplay(display);
    if (entered === null) return;
    setValues((current) => ({ ...current, [field]: entered }));
    setExpression(`${field} =`);
    setStartEntry(true);
  };

  const onKey = (action, label) => {
    if (action === 'digit') {
      enterDigit(label);
    } else if (action === 'decimal') {
      enterDigit('.');
    } else if (action === 'field' && TVM_FIELDS.includes(label)) {
      applyField(label);
    } else if (action === 'compute') {
      setComputeNext(true);
      setExpression('CPT');
      setStartEntry(true);
    } else if (action === 'begin') {
      setValues((current) => ({ ...current, begin: !current.begin }));
      setStartEntry(true);
    } else if (action === 'operator') {
      const operator = label === '−' ? '-' : label;
      setExpression(`${display} ${operator}`);
      setStartEntry(true);
    } else if (action === 'equals') {
      if (!expression) return;
      const result = evaluateExpression(`${expression} ${display}`).result;
      setDisplay(result);
      setExpression('');
      setStartEntry(true);
    } else if (action === 'negate') {
      const value = readDisplay(display);
      if (value !== null) setDisplay(formatNumber(-value));
    } else if (action === 'percent') {
      const value = readDisplay(display);
      if (value !== null) setDisplay(formatNumber(value / 100));
    } else if (action === 'clear') {
      setValues(emptyValues());
      setDisplay('0');
      setExpression('');
      setComputeNext(false);
      setStartEntry(true);
    } else if (action === 'backspace') {
      setDisplay((current) => (startEntry ? '0' : current.slice(0, -1) || '0'));
      setStartEntry(false);
    } else if (action === 'secondary') {
      setExpression((current) => (current === '2ND' ? '' : '2ND'));
    }
  };

  return (
    <section className="ba-calculator" aria-label="Financial calculator">
      <header className="ba-calculator-brand">
        <h2>Financial Calculator</h2>
        <p>Business calculator</p>
      </header>
      <div className="ba-screen" role="status" aria-label="Calculator display">
        <div className="ba-screen-status">
          <span>{expression || selectedField}</span>
          <span>{values.begin ? 'BGN' : 'END'}</span>
        </div>
        <output className="ba-screen-value" data-testid="financial-result">
          {display}
        </output>
        <div className="ba-screen-fields">
          {TVM_FIELDS.map((field) => (
            <span key={field} className={selectedField === field ? 'selected' : ''}>
              {field} {values[field] === null ? '—' : formatNumber(values[field])}
            </span>
          ))}
        </div>
      </div>
      <FinancialKeypad onKey={onKey} />
    </section>
  );
};
