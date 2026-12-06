import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Display } from './components/Display';
import { StandardKeypad } from './components/StandardKeypad';
import { ScientificKeypad } from './components/ScientificKeypad';
import { UnitConverter } from './components/UnitConverter';
import { FinancialCalculator } from './components/FinancialCalculator';
import { FunctionGrapher } from './components/FunctionGrapher';
import { HistoryDrawer } from './components/HistoryDrawer';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import {
  calculateInternalRateOfReturn,
  calculateNetPresentValue,
  evaluateExpression,
  formatNumber,
  handleCoreFunction,
} from './utils/evaluator';
import { playSound } from './utils/audio';

// @clause:xy-story:REQ-002 keypad input and display state
// @clause:xy-story:REQ-003 visible calculator function modes
// @clause:xy-story:REQ-005 recoverable invalid calculation state
export default function App() {
  const [activeMode, setActiveMode] = useState('standard');
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('0');
  const [numericResult, setNumericResult] = useState(0);
  const [lastEvaluated, setLastEvaluated] = useState(false);
  const [angleUnit, setAngleUnit] = useState('DEG');
  const [memoryValue, setMemoryValue] = useState(0);
  const [secondMode, setSecondMode] = useState(false);
  const [hyperbolicMode, setHyperbolicMode] = useState(false);
  const [inverseMode, setInverseMode] = useState(false);
  const [isPowered, setIsPowered] = useState(true);
  const [financialStatus, setFinancialStatus] = useState('');
  const [cashFlows, setCashFlows] = useState([]);
  const [financialRegisters, setFinancialRegisters] = useState({
    N: 0,
    'I/Y': 0,
    PV: 0,
    PMT: 0,
    FV: 0,
  });
  const [financialAction, setFinancialAction] = useState(null);

  // Customization & UI state
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('apex_theme') || 'classic';
    } catch {
      return 'classic';
    }
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('apex_sound');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('apex_history')) || [];
    } catch (e) {
      return [];
    }
  });

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  // Sync theme to document body data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('apex_theme', theme);
    } catch {
      // Storage may be unavailable in private or restricted browser contexts.
    }
  }, [theme]);

  // Sync sound settings
  useEffect(() => {
    try {
      localStorage.setItem('apex_sound', JSON.stringify(soundEnabled));
    } catch {
      // Storage may be unavailable in private or restricted browser contexts.
    }
  }, [soundEnabled]);

  // Sync history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('apex_history', JSON.stringify(history));
    } catch {
      // Storage may be unavailable in private or restricted browser contexts.
    }
  }, [history]);

  // Handlers for digit, operator, clear, backspace, equals
  const handleDigit = useCallback(
    (digit) => {
      if (lastEvaluated) {
        setExpression(digit);
        setResult(digit);
        setNumericResult(null);
        setLastEvaluated(false);
      } else {
        const nextExpr = expression === '0' ? digit : handleCoreFunction(expression, digit);
        setExpression(nextExpr);
      }
    },
    [expression, lastEvaluated]
  );

  const handleOperator = useCallback(
    (op) => {
      setLastEvaluated(false);
      if (!expression && result && result !== '0' && result !== 'Error') {
        const previousValue = numericResult ?? Number(result.replace(/,/g, ''));
        setExpression(String(previousValue) + ' ' + op + ' ');
      } else {
        setExpression((prev) => prev + ' ' + op + ' ');
      }
    },
    [expression, result, numericResult]
  );

  const handleClear = useCallback(() => {
    setExpression('');
    setResult('0');
    setNumericResult(0);
    setLastEvaluated(false);
    setSecondMode(false);
    setHyperbolicMode(false);
    setInverseMode(false);
    setFinancialStatus('');
  }, []);

  const handleBackspace = useCallback(() => {
    if (lastEvaluated) {
      handleClear();
      return;
    }
    setExpression((prev) => {
      if (prev.endsWith(' ')) {
        return prev.slice(0, -3); // Remove operator with spaces
      }
      return prev.slice(0, -1);
    });
  }, [lastEvaluated, handleClear]);

  const handleNegate = useCallback(() => {
    if (!expression) return;
    if (expression.startsWith('-(') && expression.endsWith(')')) {
      setExpression(expression.slice(2, -1));
    } else {
      setExpression(`-(${expression})`);
    }
  }, [expression]);

  const handlePercent = useCallback(() => {
    if (!expression) return;
    setExpression((prev) => prev + '%');
  }, [expression]);

  const handleEquals = useCallback(() => {
    if (!expression || expression.trim() === '') return;

    const evalRes = evaluateExpression(expression, angleUnit);
    setResult(evalRes.result);
    setNumericResult(typeof evalRes.rawResult === 'number' ? evalRes.rawResult : null);
    setLastEvaluated(true);

    if (!evalRes.error && evalRes.result !== 'Error') {
      const newEntry = {
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        expression: expression,
        result: evalRes.result,
      };
      setHistory((prev) => [newEntry, ...prev.slice(0, 49)]); // Keep last 50 items
    }
  }, [expression, angleUnit]);

  const handleMemory = useCallback(
    (type) => {
      const currentNum = numericResult ?? (parseFloat(result.replace(/,/g, '')) || 0);
      switch (type) {
        case 'MC':
          setMemoryValue(0);
          break;
        case 'MR':
          setExpression((prev) => `${prev}${memoryValue}`);
          setLastEvaluated(false);
          break;
        case 'M+':
          setMemoryValue((prev) => prev + currentNum);
          break;
        case 'M-':
          setMemoryValue((prev) => prev - currentNum);
          break;
        default:
          break;
      }
    },
    [result, numericResult, memoryValue]
  );

  const handleFinancialKey = useCallback(
    (key) => {
      if (key === 'ON/OFF') {
        setIsPowered((powered) => !powered);
        setFinancialStatus('');
        return;
      }
      if (!isPowered) return;

      const statusByKey = {
        '↓': 'Insert mode',
        INS: 'Insert mode',
        '→': 'Register navigation',
        'P/Y': 'P/Y mode',
        BGN: 'BGN mode',
        AMORT: 'AMORT mode',
        DATA: 'DATA function mode',
        STAT: 'STAT function mode',
        BOND: 'BOND function mode',
        K: 'K selected',
        DEPR: 'DEPR selected',
        'Δ%': 'Δ% selected',
        BRKEVN: 'BRKEVN selected',
        'xP/Y': 'xP/Y function mode',
        nPr: 'nPr function mode',
        nCr: 'nCr function mode',
        QUIT: 'Calculator ready',
        SET: 'Settings mode',
        MEM: `Memory ${formatNumber(memoryValue)}`,
        FORMAT: 'Display format selected',
        ICONV: 'ICONV utility mode',
        PROFIT: 'PROFIT utility mode',
      };
      if (statusByKey[key]) {
        setFinancialStatus(statusByKey[key]);
        return;
      }

      if (key === 'DEL') {
        handleBackspace();
        setFinancialStatus('Entry deleted');
        return;
      }
      if (key === 'STO' || key === 'RCL') {
        setFinancialAction(key);
        setFinancialStatus(`${key}: select N, I/Y, PV, PMT, or FV`);
        return;
      }
      if (key === 'CLR TVM') {
        setFinancialRegisters({ N: 0, 'I/Y': 0, PV: 0, PMT: 0, FV: 0 });
        setCashFlows([]);
        setFinancialAction(null);
        setFinancialStatus('TVM registers cleared');
        return;
      }
      if (['N', 'I/Y', 'PV', 'PMT', 'FV'].includes(key)) {
        if (financialAction === 'STO') {
          const value = expression
            ? evaluateExpression(expression, angleUnit).rawResult
            : numericResult;
          if (typeof value !== 'number' || !Number.isFinite(value)) {
            setFinancialStatus('Enter a numeric value before storing');
          } else {
            setFinancialRegisters((registers) => ({ ...registers, [key]: value }));
            setFinancialStatus(`${key} stored`);
          }
          setFinancialAction(null);
          return;
        }
        if (financialAction === 'RCL') {
          const value = financialRegisters[key];
          setExpression(String(value));
          setResult(formatNumber(value));
          setNumericResult(value);
          setLastEvaluated(false);
          setFinancialStatus(`${key} recalled`);
          setFinancialAction(null);
          return;
        }
        setResult(formatNumber(financialRegisters[key]));
        setNumericResult(financialRegisters[key]);
        setFinancialStatus(`${key} register`);
        return;
      }
      if (key === 'CF') {
        const value = expression.trim() ? evaluateExpression(expression, angleUnit).rawResult : null;
        if (typeof value === 'number' && Number.isFinite(value)) {
          setCashFlows((flows) => [...flows, value]);
          setFinancialStatus(`CF${cashFlows.length} recorded`);
          setExpression('');
          setResult('0');
          setNumericResult(0);
        } else {
          setFinancialStatus(`Cash flow entries: ${cashFlows.length}; enter a value and press CF`);
        }
        return;
      }
      if (key === 'NPV' || key === 'IRR') {
        const financialValue =
          key === 'NPV'
            ? calculateNetPresentValue(financialRegisters['I/Y'], cashFlows)
            : calculateInternalRateOfReturn(cashFlows);
        if (financialValue === null || !Number.isFinite(financialValue)) {
          setResult('Error');
          setNumericResult(null);
          setFinancialStatus(`Unable to calculate ${key}; check cash flows`);
        } else {
          setResult(formatNumber(financialValue));
          setNumericResult(financialValue);
          setFinancialStatus(`${key} result`);
        }
        setExpression('');
        setLastEvaluated(true);
        return;
      }
      if (key === 'INV') {
        const enabled = !inverseMode;
        setInverseMode(enabled);
        setFinancialStatus(`Inverse mode ${enabled ? 'on' : 'off'}`);
        return;
      }
      if (key === 'HYP') {
        const enabled = !hyperbolicMode;
        setHyperbolicMode(enabled);
        setFinancialStatus(`Hyperbolic mode ${enabled ? 'on' : 'off'}`);
        return;
      }
      if (key === 'RAND') {
        const randomValue = Math.random();
        setExpression(String(randomValue));
        setResult(formatNumber(randomValue));
        setNumericResult(randomValue);
        setFinancialStatus('Random value');
        return;
      }
      if (key === 'CLR WORK') {
        setExpression('');
        setResult('0');
        setNumericResult(0);
        setCashFlows([]);
        setFinancialStatus('Work cleared');
        return;
      }
      if (key === 'K' || key === 'DEPR' || key === 'Δ%' || key === 'BRKEVN') {
        setFinancialStatus(`${key} selected`);
        return;
      }
      if (key === 'SIN' || key === 'COS' || key === 'TAN' || key === 'eˣ') {
        const name = { SIN: 'sin', COS: 'cos', TAN: 'tan' }[key];
        const functionName = hyperbolicMode ? `${name}h` : name;
        const token =
          key === 'eˣ'
            ? 'e^('
            : `${inverseMode ? 'a' : ''}${functionName}(`;
        setExpression((current) => handleCoreFunction(current, token));
        setInverseMode(false);
        setFinancialStatus(`${key} function`);
        return;
      }
      if (key === 'ROUND') {
        const value = expression.trim()
          ? evaluateExpression(expression, angleUnit).rawResult
          : numericResult;
        if (typeof value !== 'number' || !Number.isFinite(value)) {
          setFinancialStatus('Enter a valid number to round');
          return;
        }
        const rounded = Math.round(value);
        setExpression(String(rounded));
        setResult(formatNumber(rounded));
        setNumericResult(rounded);
        setLastEvaluated(true);
        setFinancialStatus('Rounded to nearest integer');
        return;
      }
      if (key === 'DATE') {
        const date = new Date().toLocaleDateString();
        setExpression('');
        setResult(date);
        setNumericResult(null);
        setLastEvaluated(true);
        setFinancialStatus('Current date');
        return;
      }
      if (key === 'RESET') {
        handleClear();
        setFinancialRegisters({ N: 0, 'I/Y': 0, PV: 0, PMT: 0, FV: 0 });
        setCashFlows([]);
        setFinancialStatus('Calculator reset');
        return;
      }
      if (key === 'ANS') {
        setExpression((current) => handleCoreFunction(current, String(numericResult ?? 0)));
        return;
      }
      setFinancialStatus(`${key} mode`);
    },
    [
      angleUnit,
      cashFlows,
      expression,
      financialAction,
      financialRegisters,
      handleClear,
      handleBackspace,
      hyperbolicMode,
      isPowered,
      inverseMode,
      memoryValue,
      numericResult,
    ]
  );

  // Global Keyboard listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (!isPowered) return;

      const key = e.key;

      if (key >= '0' && key <= '9') {
        playSound('digit', soundEnabled);
        handleDigit(key);
      } else if (key === '.') {
        playSound('digit', soundEnabled);
        handleDigit('.');
      } else if (key === '+') {
        playSound('operator', soundEnabled);
        handleOperator('+');
      } else if (key === '-') {
        playSound('operator', soundEnabled);
        handleOperator('-');
      } else if (key === '*') {
        playSound('operator', soundEnabled);
        handleOperator('×');
      } else if (key === '/') {
        e.preventDefault();
        playSound('operator', soundEnabled);
        handleOperator('÷');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        playSound('equals', soundEnabled);
        handleEquals();
      } else if (key === 'Backspace') {
        playSound('digit', soundEnabled);
        handleBackspace();
      } else if (key === 'Escape') {
        playSound('clear', soundEnabled);
        handleClear();
      } else if (key === '%') {
        playSound('operator', soundEnabled);
        handlePercent();
      } else if (key === '^') {
        playSound('operator', soundEnabled);
        handleDigit('^');
      } else if (key.toLowerCase() === 's') {
        playSound('operator', soundEnabled);
        handleDigit('sin(');
      } else if (key.toLowerCase() === 'c') {
        playSound('operator', soundEnabled);
        handleDigit('cos(');
      } else if (key.toLowerCase() === 't') {
        playSound('operator', soundEnabled);
        handleDigit('tan(');
      } else if (key.toLowerCase() === 'p') {
        playSound('digit', soundEnabled);
        handleDigit('π');
      } else if (key.toLowerCase() === 'e') {
        playSound('digit', soundEnabled);
        handleDigit('e');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    soundEnabled,
    handleDigit,
    handleOperator,
    handleEquals,
    handleBackspace,
    handleClear,
    handlePercent,
    isPowered,
  ]);

  return (
    <div className="calculator-shell w-full max-w-xl mx-auto p-4 sm:p-6 min-h-screen flex items-center justify-center">
      <main className="calculator-body glass-card w-full p-5 sm:p-7 flex flex-col items-center">
        {/* Top Header */}
        <Header
          activeMode={activeMode}
          setActiveMode={setActiveMode}
          currentTheme={theme}
          setTheme={setTheme}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          toggleHistory={() => setIsHistoryOpen(true)}
          toggleKeyboardModal={() => setIsKeyboardOpen(true)}
        />

        {/* Dynamic Content based on Active Mode */}
        {activeMode === 'standard' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <Display
              expression={expression}
              result={result}
              status={financialStatus}
              powered={isPowered}
              angleUnit={angleUnit}
              setAngleUnit={setAngleUnit}
              memoryValue={memoryValue}
              soundEnabled={soundEnabled}
              onBackspace={handleBackspace}
              onClear={handleClear}
            />
            <StandardKeypad
              onDigit={handleDigit}
              onOperator={handleOperator}
              onEquals={handleEquals}
              onClear={handleClear}
              onBackspace={handleBackspace}
              onNegate={handleNegate}
              onPercent={handlePercent}
              onMemory={handleMemory}
              onFinancialKey={handleFinancialKey}
              secondMode={secondMode}
              onSecondToggle={setSecondMode}
              powered={isPowered}
              soundEnabled={soundEnabled}
            />
          </div>
        )}

        {activeMode === 'scientific' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <Display
              expression={expression}
              result={result}
              status={financialStatus}
              powered={isPowered}
              angleUnit={angleUnit}
              setAngleUnit={setAngleUnit}
              memoryValue={memoryValue}
              soundEnabled={soundEnabled}
              onBackspace={handleBackspace}
              onClear={handleClear}
            />
            <ScientificKeypad
              onDigit={handleDigit}
              onOperator={handleOperator}
              onEquals={handleEquals}
              onClear={handleClear}
              onBackspace={handleBackspace}
              onNegate={handleNegate}
              onPercent={handlePercent}
              onMemory={handleMemory}
              onFinancialKey={handleFinancialKey}
              secondMode={secondMode}
              onSecondToggle={setSecondMode}
              powered={isPowered}
              soundEnabled={soundEnabled}
            />
          </div>
        )}

        {activeMode === 'converter' && <UnitConverter soundEnabled={soundEnabled} />}

        {activeMode === 'financial' && <FinancialCalculator soundEnabled={soundEnabled} />}

        {activeMode === 'grapher' && <FunctionGrapher soundEnabled={soundEnabled} />}
      </main>

      {/* History Side Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistory={(item) => {
          setExpression(item.expression);
          setResult(item.result);
          setIsHistoryOpen(false);
        }}
        onClearHistory={() => setHistory([])}
        soundEnabled={soundEnabled}
      />

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={isKeyboardOpen}
        onClose={() => setIsKeyboardOpen(false)}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}
