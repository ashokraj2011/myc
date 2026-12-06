import { useState } from 'react';
import {
  calculateAmortization,
  calculateBondPrice,
  calculateBreakEven,
  calculateCompoundInterest,
  calculateDateDifference,
  calculateDepreciation,
  calculateIRR,
  calculateNPV,
  calculateStatistics,
  calculateEMI,
  calculateTip,
  formatNumber,
  solveTVM,
} from '../utils/evaluator';
import { Landmark, TrendingUp, Users } from 'lucide-react';
import { playSound } from '../utils/audio';

const Field = ({ label, value, onChange, type = 'number' }) => (
  <label className="financial-field">
    <span>{label}</span>
    <input type={type} value={value} onChange={(event) => onChange(event.target.value)} />
  </label>
);

const Result = ({ label, value }) => (
  <div className="calculator-display flex flex-col gap-1">
    <span className="text-xs u-text-text-muted font-medium">{label}</span>
    <span className="text-xl font-mono font-bold u-text-text-accent">{value}</span>
  </div>
);

// @clause:BS-CALC:REQ-004 Provides the financial workflows shown on the reference calculator.
export const FinancialCalculator = ({ soundEnabled, initialTab = 'tvm' }) => {
  const [subTab, setSubTab] = useState(initialTab);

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
  const [tvm, setTvm] = useState({ N: '12', IY: '5', PV: '-1000', PMT: '0', FV: '', PY: '12', timing: 'END' });
  const [cashFlows, setCashFlows] = useState('-1000,300,400,500');
  const [discountRate, setDiscountRate] = useState('10');
  const [amortization, setAmortization] = useState({ principal: '10000', rate: '6', payments: '12', totalPayments: '60', paid: '6' });
  const [depreciation, setDepreciation] = useState({ cost: '10000', salvage: '1000', life: '5', year: '1', method: 'SL' });
  const [observations, setObservations] = useState('1,2,3');
  const [bond, setBond] = useState({ face: '1000', coupon: '5', yield: '4', payments: '2', years: '5' });
  const [dates, setDates] = useState({ start: '2026-01-01', end: '2026-12-31' });
  const [breakEven, setBreakEven] = useState({ fixed: '1000', price: '10', cost: '5' });

  const emiRes = calculateEMI(principal, rate, tenure);
  const ciRes = calculateCompoundInterest(ciPrincipal, ciRate, ciYears);
  const tipRes = calculateTip(billAmount, tipPercent, peopleCount);
  const tvmRes = solveTVM(tvm);
  const flowValues = cashFlows.split(',').map((value) => value.trim()).filter(Boolean);
  const npvRes = calculateNPV(flowValues, discountRate);
  const irrRes = calculateIRR(flowValues);
  const amortizationRes = calculateAmortization(
    amortization.principal,
    amortization.rate,
    amortization.payments,
    amortization.totalPayments,
    amortization.paid
  );
  const depreciationRes = calculateDepreciation(depreciation.cost, depreciation.salvage, depreciation.life, depreciation.year, depreciation.method);
  const statisticsRes = calculateStatistics(observations.split(',').map((value) => value.trim()).filter(Boolean));
  const bondRes = calculateBondPrice(bond.face, bond.coupon, bond.yield, bond.payments, bond.years);
  const dateRes = calculateDateDifference(dates.start, dates.end);
  const breakEvenRes = calculateBreakEven(breakEven.fixed, breakEven.price, breakEven.cost);
  const updateObject = (setter, key, value) => setter((current) => ({ ...current, [key]: value }));
  const display = (value) => (Number.isFinite(value) ? formatNumber(value) : 'Error');

  return (
    <div className="w-full flex flex-col gap-5 animate-fade-in p-1">
      {/* Sub Tabs */}
      <div className="financial-tabs u-bg-display-bg p-1 rounded-xl border u-border-card-border">
        {[
          ['tvm', 'TVM'],
          ['cashflow', 'Cash Flow'],
          ['amortization', 'Amortization'],
          ['depreciation', 'Depreciation'],
          ['statistics', 'Statistics'],
          ['bond', 'Bond'],
          ['date', 'Date'],
          ['breakeven', 'Break-even'],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              playSound('mode', soundEnabled);
              setSubTab(id);
            }}
            className={`calc-btn financial-tab ${subTab === id ? 'u-bg-text-accent text-slate-950 shadow-md' : 'u-text-text-muted u-htext-text-main'}`}
          >
            {label}
          </button>
        ))}
        <button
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

      {subTab === 'tvm' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Time Value of Money</h2>
          <div className="financial-fields">
            {['N', 'IY', 'PV', 'PMT', 'FV'].map((key) => (
              <Field key={key} label={key === 'IY' ? 'I/Y (%)' : key} value={tvm[key]} onChange={(value) => updateObject(setTvm, key, value)} />
            ))}
            <Field label="Payments per year (P/Y)" value={tvm.PY} onChange={(value) => updateObject(setTvm, 'PY', value)} />
            <label className="financial-field">
              <span>Payment timing</span>
              <select value={tvm.timing} onChange={(event) => updateObject(setTvm, 'timing', event.target.value)}>
                <option value="END">END</option>
                <option value="BGN">BGN</option>
              </select>
            </label>
          </div>
          <p role="status">{tvmRes.error || `Solved value: ${display(tvmRes.value)}`}</p>
        </div>
      )}

      {subTab === 'cashflow' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Cash Flow</h2>
          <Field label="Cash flows (period 0 first, comma-separated)" value={cashFlows} type="text" onChange={setCashFlows} />
          <Field label="Discount rate (%)" value={discountRate} onChange={setDiscountRate} />
          <div className="financial-results">
            <Result label="NPV" value={display(npvRes.value)} />
            <Result label="IRR (%)" value={display(irrRes.value)} />
          </div>
          {(npvRes.error || irrRes.error) && <p role="status">{npvRes.error || irrRes.error}</p>}
        </div>
      )}

      {subTab === 'amortization' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Amortization</h2>
          <div className="financial-fields">
            <Field label="Principal" value={amortization.principal} onChange={(value) => updateObject(setAmortization, 'principal', value)} />
            <Field label="Annual rate (%)" value={amortization.rate} onChange={(value) => updateObject(setAmortization, 'rate', value)} />
            <Field label="Payments per year" value={amortization.payments} onChange={(value) => updateObject(setAmortization, 'payments', value)} />
            <Field label="Total payments" value={amortization.totalPayments} onChange={(value) => updateObject(setAmortization, 'totalPayments', value)} />
            <Field label="Payments made" value={amortization.paid} onChange={(value) => updateObject(setAmortization, 'paid', value)} />
          </div>
          <div className="financial-results">
            <Result label="Balance" value={display(amortizationRes.balance)} />
            <Result label="Principal paid" value={display(amortizationRes.principalPaid)} />
            <Result label="Interest paid" value={display(amortizationRes.interestPaid)} />
          </div>
          {amortizationRes.error && <p role="status">{amortizationRes.error}</p>}
        </div>
      )}

      {subTab === 'depreciation' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Depreciation</h2>
          <div className="financial-fields">
            <Field label="Cost" value={depreciation.cost} onChange={(value) => updateObject(setDepreciation, 'cost', value)} />
            <Field label="Salvage value" value={depreciation.salvage} onChange={(value) => updateObject(setDepreciation, 'salvage', value)} />
            <Field label="Useful life (years)" value={depreciation.life} onChange={(value) => updateObject(setDepreciation, 'life', value)} />
            <Field label="Year" value={depreciation.year} onChange={(value) => updateObject(setDepreciation, 'year', value)} />
            <label className="financial-field">
              <span>Method</span>
              <select value={depreciation.method} onChange={(event) => updateObject(setDepreciation, 'method', event.target.value)}>
                <option value="SL">Straight line</option>
                <option value="DB">Double declining</option>
              </select>
            </label>
          </div>
          <div className="financial-results">
            <Result label="Depreciation" value={display(depreciationRes.expense)} />
            <Result label="Book value" value={display(depreciationRes.bookValue)} />
          </div>
          {depreciationRes.error && <p role="status">{depreciationRes.error}</p>}
        </div>
      )}

      {subTab === 'statistics' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Statistics</h2>
          <Field label="Observations (comma-separated)" value={observations} type="text" onChange={setObservations} />
          <div className="financial-results">
            <Result label="Count" value={display(statisticsRes.count)} />
            <Result label="Mean" value={display(statisticsRes.mean)} />
            <Result label="Sample standard deviation" value={display(statisticsRes.standardDeviation)} />
          </div>
          {statisticsRes.error && <p role="status">{statisticsRes.error}</p>}
        </div>
      )}

      {subTab === 'bond' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Bond</h2>
          <div className="financial-fields">
            <Field label="Face value" value={bond.face} onChange={(value) => updateObject(setBond, 'face', value)} />
            <Field label="Coupon rate (%)" value={bond.coupon} onChange={(value) => updateObject(setBond, 'coupon', value)} />
            <Field label="Yield (%)" value={bond.yield} onChange={(value) => updateObject(setBond, 'yield', value)} />
            <Field label="Payments per year" value={bond.payments} onChange={(value) => updateObject(setBond, 'payments', value)} />
            <Field label="Years" value={bond.years} onChange={(value) => updateObject(setBond, 'years', value)} />
          </div>
          <Result label="Bond price" value={display(bondRes.value)} />
          {bondRes.error && <p role="status">{bondRes.error}</p>}
        </div>
      )}

      {subTab === 'date' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Date</h2>
          <Field label="Start date" value={dates.start} type="date" onChange={(value) => updateObject(setDates, 'start', value)} />
          <Field label="End date" value={dates.end} type="date" onChange={(value) => updateObject(setDates, 'end', value)} />
          <Result label="Days between dates" value={display(dateRes.days)} />
          {dateRes.error && <p role="status">{dateRes.error}</p>}
        </div>
      )}

      {subTab === 'breakeven' && (
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2>Profit / Break-even</h2>
          <div className="financial-fields">
            <Field label="Fixed costs" value={breakEven.fixed} onChange={(value) => updateObject(setBreakEven, 'fixed', value)} />
            <Field label="Unit price" value={breakEven.price} onChange={(value) => updateObject(setBreakEven, 'price', value)} />
            <Field label="Unit cost" value={breakEven.cost} onChange={(value) => updateObject(setBreakEven, 'cost', value)} />
          </div>
          <div className="financial-results">
            <Result label="Contribution margin" value={display(breakEvenRes.contribution)} />
            <Result label="Break-even units" value={display(breakEvenRes.units)} />
          </div>
          {breakEvenRes.error && <p role="status">{breakEvenRes.error}</p>}
        </div>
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
