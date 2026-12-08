import React, { useState } from 'react';
import {
  calculateEMI,
  calculateCompoundInterest,
  calculateTip,
  evaluateExpression,
  formatNumber,
} from '../utils/evaluator';
import { Landmark, TrendingUp, Users, DollarSign } from 'lucide-react';
import { playSound } from '../utils/audio';
import {
  calculateFinancialRatio,
  calculateIRR,
  calculateNPV,
  solveTimeValueOfMoney,
} from '../utils/financialCalculations';

const ratioFields = {
  currentRatio: ['currentAssets', 'currentLiabilities'],
  quickRatio: ['cash', 'marketableSecurities', 'accountsReceivable', 'currentLiabilities'],
  debtToEquity: ['totalLiabilities', 'shareholdersEquity'],
  grossMargin: ['revenue', 'costOfGoodsSold'],
  netProfitMargin: ['netIncome', 'revenue'],
  returnOnAssets: ['netIncome', 'averageTotalAssets'],
  returnOnEquity: ['netIncome', 'averageShareholdersEquity'],
};

const ratioLabels = {
  currentRatio: 'Current ratio',
  quickRatio: 'Quick ratio',
  debtToEquity: 'Debt-to-equity',
  grossMargin: 'Gross margin',
  netProfitMargin: 'Net profit margin',
  returnOnAssets: 'Return on assets',
  returnOnEquity: 'Return on equity',
};

const fieldLabels = {
  currentAssets: 'Current assets',
  currentLiabilities: 'Current liabilities',
  cash: 'Cash',
  marketableSecurities: 'Marketable securities',
  accountsReceivable: 'Accounts receivable',
  totalLiabilities: 'Total liabilities',
  shareholdersEquity: "Shareholders' equity",
  revenue: 'Revenue',
  costOfGoodsSold: 'Cost of goods sold',
  netIncome: 'Net income',
  averageTotalAssets: 'Average total assets',
  averageShareholdersEquity: "Average shareholders' equity",
};

// @clause:CODEX-STORY:REQ-001 BA II Plus-style calculator face and visible keypad.
// @clause:CODEX-STORY:REQ-002 Keypad entry, sign/clear, and arithmetic operations.
// @clause:CODEX-STORY:REQ-003 TVM fields, timing controls, and solve action.
// @clause:CODEX-STORY:REQ-004 Ordered cash-flow inputs and NPV/IRR actions.
// @clause:CODEX-STORY:REQ-005 Selector and inputs for all specified financial ratios.
export const FinancialCalculator = ({ soundEnabled }) => {
  const [subTab, setSubTab] = useState('calculator');
  const [expression, setExpression] = useState('');
  const [calculatorResult, setCalculatorResult] = useState('0');
  const [lastEvaluated, setLastEvaluated] = useState(false);
  const [tvmValues, setTvmValues] = useState({ N: '', IY: '', PV: '', PMT: '', FV: '' });
  const [tvmTarget, setTvmTarget] = useState('FV');
  const [paymentTiming, setPaymentTiming] = useState('end');
  const [financialResult, setFinancialResult] = useState('');
  const [cashFlowText, setCashFlowText] = useState('');
  const [discountRate, setDiscountRate] = useState('');
  const [selectedRatio, setSelectedRatio] = useState('currentRatio');
  const [ratioValues, setRatioValues] = useState({});

  const handleCalculatorKey = (key) => {
    if (/^\d$/.test(key) || key === '.') {
      const next = lastEvaluated ? key : expression + key;
      setExpression(next);
      setCalculatorResult(next);
      setLastEvaluated(false);
      return;
    }
    if (['+', '−', '×', '÷'].includes(key)) {
      const base = lastEvaluated ? calculatorResult.replace(/,/g, '') : expression;
      const operator = key === '−' ? '-' : key;
      setExpression(`${base} ${operator} `);
      setCalculatorResult(base);
      setLastEvaluated(false);
      return;
    }
    if (key === 'CE/C') {
      setExpression('');
      setCalculatorResult('0');
      setLastEvaluated(false);
      return;
    }
    if (key === 'DEL') {
      setExpression((current) => current.slice(0, -1));
      setLastEvaluated(false);
      return;
    }
    if (key === '±') {
      if (!expression) return;
      const updated = expression.startsWith('-(') && expression.endsWith(')')
        ? expression.slice(2, -1)
        : `-(${expression})`;
      setExpression(updated);
      setCalculatorResult(updated);
      return;
    }
    if (key === '=') {
      if (!expression.trim()) return;
      const evaluated = evaluateExpression(expression);
      setCalculatorResult(evaluated.result);
      setLastEvaluated(true);
    }
  };

  const solveTvm = () => {
    const solved = solveTimeValueOfMoney(tvmValues, tvmTarget, paymentTiming);
    setFinancialResult(solved.ok ? formatNumber(solved.value) : solved.error);
  };

  const parsedCashFlows = () =>
    cashFlowText.split(/[\s,]+/).filter(Boolean).map((value) => value);

  const calculateCashFlowResult = (kind) => {
    const result = kind === 'NPV'
      ? calculateNPV(parsedCashFlows(), discountRate === '' ? '' : Number(discountRate) / 100)
      : calculateIRR(parsedCashFlows());
    setFinancialResult(
      result.ok
        ? kind === 'IRR' ? `${formatNumber(result.value * 100)}%` : formatNumber(result.value)
        : result.error
    );
  };

  const calculateRatioResult = () => {
    const result = calculateFinancialRatio(selectedRatio, ratioValues);
    setFinancialResult(result.ok ? formatNumber(result.value) : result.error);
  };

  const setTvmField = (field, value) => {
    setTvmValues((current) => ({ ...current, [field]: value }));
  };

  const setRatioField = (field, value) => {
    setRatioValues((current) => ({ ...current, [field]: value }));
  };

  const openTvmField = (field) => {
    setTvmTarget(field);
    setSubTab('tvm');
  };

  const tabButtonClass = (tab) =>
    `financial-tab calc-btn ${subTab === tab ? 'financial-tab-active' : ''}`;

  // EMI State
  const [principal, setPrincipal] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');

  // Compound Interest State
  const [ciPrincipal, setCiPrincipal] = useState('100000');
  const [ciRate, setCiRate] = useState('7');
  const [ciYears, setCiYears] = useState('10');

  // Tip Splitter State
  const [billAmount, setBillAmount] = useState('120');
  const [tipPercent, setTipPercent] = useState('15');
  const [peopleCount, setPeopleCount] = useState('3');

  const emiRes = calculateEMI(principal, rate, tenure);
  const ciRes = calculateCompoundInterest(ciPrincipal, ciRate, ciYears);
  const tipRes = calculateTip(billAmount, tipPercent, peopleCount);

  return (
    <div className="w-full flex flex-col gap-5 animate-fade-in p-1">
      {/* Sub Tabs */}
      <div className="financial-tabs u-bg-display-bg p-1 rounded-xl border u-border-card-border">
        {[
          ['calculator', 'BA II Plus'],
          ['tvm', 'TVM'],
          ['cashflow', 'NPV / IRR'],
          ['ratios', 'Ratios'],
        ].map(([tab, label]) => (
          <button
            key={tab}
            type="button"
            aria-pressed={subTab === tab}
            onClick={() => {
              playSound('mode', soundEnabled);
              setSubTab(tab);
            }}
            className={tabButtonClass(tab)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={subTab === 'emi'}
          onClick={() => {
            playSound('mode', soundEnabled);
            setSubTab('emi');
          }}
          className={`calc-btn flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            subTab === 'emi'
              ? 'u-bg-text-accent text-slate-950 shadow-md'
              : 'u-text-text-muted u-htext-text-main'
          }`}
        >
          <Landmark className="w-3.5 h-3.5" />
          <span>Loan EMI</span>
        </button>
        <button
          type="button"
          aria-pressed={subTab === 'compound'}
          onClick={() => {
            playSound('mode', soundEnabled);
            setSubTab('compound');
          }}
          className={`calc-btn flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            subTab === 'compound'
              ? 'u-bg-text-accent text-slate-950 shadow-md'
              : 'u-text-text-muted u-htext-text-main'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Compound Interest</span>
        </button>
        <button
          type="button"
          aria-pressed={subTab === 'tip'}
          onClick={() => {
            playSound('mode', soundEnabled);
            setSubTab('tip');
          }}
          className={`calc-btn flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            subTab === 'tip'
              ? 'u-bg-text-accent text-slate-950 shadow-md'
              : 'u-text-text-muted u-htext-text-main'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Tip Splitter</span>
        </button>
      </div>

      {subTab === 'calculator' && (
        <section className="ba2-device" aria-label="BA II Plus calculator">
          <div className="ba2-brand">
            <strong>BA II Plus</strong>
            <span>BUSINESS ANALYST</span>
          </div>
          <div className="ba2-screen" aria-live="polite">
            <span className="ba2-screen-label">{expression || '0'}</span>
            <output>{calculatorResult}</output>
          </div>
          <div className="ba2-keypad">
            {[
              ['CE/C', 'DEL', 'TVM', 'NPV', 'IRR'],
              ['N', 'I/Y', 'PV', 'PMT', 'FV'],
              ['7', '8', '9', '÷', '×'],
              ['4', '5', '6', '−', '+'],
              ['1', '2', '3', '0', '.'],
              ['±', '=', ''],
            ].flat().filter(Boolean).map((key) => (
              <button
                key={key}
                type="button"
                className={`ba2-key ${/^\d$/.test(key) || key === '.' ? 'ba2-key-number' : ''}`}
                onClick={() => {
                  playSound('digit', soundEnabled);
                  if (key === 'TVM') {
                    setSubTab('tvm');
                  } else if (key === 'NPV' || key === 'IRR') {
                    setSubTab('cashflow');
                    setFinancialResult('');
                  } else if (['N', 'I/Y', 'PV', 'PMT', 'FV'].includes(key)) {
                    openTvmField(key === 'I/Y' ? 'IY' : key);
                  } else {
                    handleCalculatorKey(key);
                  }
                }}
              >
                {key}
              </button>
            ))}
          </div>
        </section>
      )}

      {subTab === 'tvm' && (
        <section className="ba2-panel" aria-label="Time value of money calculator">
          <h2>Time Value of Money</h2>
          <div className="ba2-form-grid">
            {['N', 'IY', 'PV', 'PMT', 'FV'].map((field) => (
              <label key={field} htmlFor={`tvm-${field}`}>
                {field === 'IY' ? 'I/Y (%)' : field}
                <input
                  id={`tvm-${field}`}
                  inputMode="decimal"
                  value={tvmValues[field]}
                  onChange={(event) => setTvmField(field, event.target.value)}
                />
              </label>
            ))}
          </div>
          <div className="ba2-action-row">
            <label>
              Payment timing
              <select value={paymentTiming} onChange={(event) => setPaymentTiming(event.target.value)}>
                <option value="end">End (END)</option>
                <option value="begin">Beginning (BGN)</option>
              </select>
            </label>
            <label>
              Field to solve
              <select
                aria-label="TVM field to solve"
                value={tvmTarget}
                onChange={(event) => setTvmTarget(event.target.value)}
              >
                {['N', 'IY', 'PV', 'PMT', 'FV'].map((field) => (
                  <option key={field} value={field}>{field === 'IY' ? 'I/Y' : field}</option>
                ))}
              </select>
            </label>
            <button type="button" className="ba2-action" onClick={solveTvm}>Solve {tvmTarget === 'IY' ? 'I/Y' : tvmTarget}</button>
          </div>
          <output className="ba2-result" aria-live="polite">{financialResult}</output>
        </section>
      )}

      {subTab === 'cashflow' && (
        <section className="ba2-panel" aria-label="NPV and IRR calculator">
          <h2>Cash Flow</h2>
          <label className="ba2-wide-field">
            Ordered cash flows (comma or space separated)
            <textarea
              aria-label="Cash flows"
              rows="4"
              value={cashFlowText}
              onChange={(event) => setCashFlowText(event.target.value)}
            />
          </label>
          <label className="ba2-rate-field">
            Discount rate (%)
            <input
              inputMode="decimal"
              value={discountRate}
              onChange={(event) => setDiscountRate(event.target.value)}
            />
          </label>
          <div className="ba2-action-row">
            <button type="button" className="ba2-action" onClick={() => calculateCashFlowResult('NPV')}>Calculate NPV</button>
            <button type="button" className="ba2-action" onClick={() => calculateCashFlowResult('IRR')}>Calculate IRR</button>
          </div>
          <output className="ba2-result" aria-live="polite">{financialResult}</output>
        </section>
      )}

      {subTab === 'ratios' && (
        <section className="ba2-panel" aria-label="Financial ratio calculator">
          <h2>Financial Ratios</h2>
          <label>
            Ratio
            <select
              aria-label="Financial ratio"
              value={selectedRatio}
              onChange={(event) => setSelectedRatio(event.target.value)}
            >
              {Object.entries(ratioLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </label>
          <div className="ba2-form-grid">
            {ratioFields[selectedRatio].map((field) => (
              <label key={field} htmlFor={`ratio-${field}`}>
                {fieldLabels[field]}
                <input
                  id={`ratio-${field}`}
                  inputMode="decimal"
                  value={ratioValues[field] || ''}
                  onChange={(event) => setRatioField(field, event.target.value)}
                />
              </label>
            ))}
          </div>
          <button type="button" className="ba2-action" onClick={calculateRatioResult}>Calculate ratio</button>
          <output className="ba2-result" aria-live="polite">{financialResult}</output>
        </section>
      )}

      {/* EMI Section */}
      {subTab === 'emi' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Loan Amount ($)</label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Interest Rate (% p.a.)</label>
              <input
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Tenure (Years)</label>
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Monthly EMI</span>
              <span className="text-xl font-mono font-bold u-text-text-accent">
                ${formatNumber(emiRes.emi)}
              </span>
            </div>
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Total Interest</span>
              <span className="text-xl font-mono font-bold text-amber-400">
                ${formatNumber(emiRes.totalInterest)}
              </span>
            </div>
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Total Payment</span>
              <span className="text-xl font-mono font-bold u-text-text-main">
                ${formatNumber(emiRes.totalPayment)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Compound Interest Section */}
      {subTab === 'compound' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Initial Deposit ($)</label>
              <input
                type="number"
                value={ciPrincipal}
                onChange={(e) => setCiPrincipal(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Annual Return (%)</label>
              <input
                type="number"
                step="0.1"
                value={ciRate}
                onChange={(e) => setCiRate(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Time Horizon (Years)</label>
              <input
                type="number"
                value={ciYears}
                onChange={(e) => setCiYears(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Future Portfolio Value</span>
              <span className="text-2xl font-mono font-bold text-emerald-400">
                ${formatNumber(ciRes.amount)}
              </span>
            </div>
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Interest Earned</span>
              <span className="text-2xl font-mono font-bold u-text-text-accent">
                ${formatNumber(ciRes.interest)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tip Splitter Section */}
      {subTab === 'tip' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Bill Total ($)</label>
              <input
                type="number"
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Tip Percentage (%)</label>
              <input
                type="number"
                value={tipPercent}
                onChange={(e) => setTipPercent(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs u-text-text-muted font-medium">Split Between (People)</label>
              <input
                type="number"
                value={peopleCount}
                onChange={(e) => setPeopleCount(e.target.value)}
                className="u-bg-btn-num-bg border u-border-card-border u-text-text-main rounded-xl p-2.5 font-mono text-sm font-semibold outline-none u-fborder-text-accent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Total Tip</span>
              <span className="text-xl font-mono font-bold text-sky-400">
                ${formatNumber(tipRes.tipTotal)}
              </span>
            </div>
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Grand Total</span>
              <span className="text-xl font-mono font-bold u-text-text-main">
                ${formatNumber(tipRes.grandTotal)}
              </span>
            </div>
            <div className="calculator-display flex flex-col gap-1">
              <span className="text-xs u-text-text-muted font-medium">Each Person Pays</span>
              <span className="text-xl font-mono font-bold text-emerald-400">
                ${formatNumber(tipRes.perPerson)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
