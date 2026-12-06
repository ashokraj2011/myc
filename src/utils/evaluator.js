import * as math from 'mathjs';

// @clause:BS-CALC:REQ-003 Evaluates scientific expressions and angle modes.
// Custom evaluator wrapper around mathjs with degree/radian support and error handling
export const evaluateExpression = (expr, angleUnit = 'DEG') => {
  if (!expr || expr.trim() === '') return { result: '0', rawResult: 0, error: null };

  try {
    let sanitized = expr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/e/g, 'e')
      .replace(/√\(([^)]+)\)/g, 'sqrt($1)')
      .replace(/√([0-9.]+)/g, 'sqrt($1)');

    // Handle percentage calculations e.g. 50 + 10% -> 50 + (50 * 0.1) or 50% -> 0.5
    // Simple trailing % replacement
    sanitized = sanitized.replace(/([0-9.]+)%/g, '($1 / 100)');

    // Factorial handling n! -> factorial(n)
    sanitized = sanitized.replace(/([0-9.]+)!/g, 'factorial($1)');

    // Angle unit adjustments for sin, cos, tan
    if (angleUnit === 'DEG') {
      // Replace sin(x) with sin(x deg), cos(x) with cos(x deg), tan(x) with tan(x deg)
      // Convert inverse-trig results from radians to degrees.
      sanitized = sanitized.replace(/\bsin\(([^)]+)\)/g, 'sin(($1) deg)');
      sanitized = sanitized.replace(/\bcos\(([^)]+)\)/g, 'cos(($1) deg)');
      sanitized = sanitized.replace(/\btan\(([^)]+)\)/g, 'tan(($1) deg)');
      sanitized = sanitized.replace(/\basin\(([^)]+)\)/g, 'asin(($1)) / deg');
      sanitized = sanitized.replace(/\bacos\(([^)]+)\)/g, 'acos(($1)) / deg');
      sanitized = sanitized.replace(/\batan\(([^)]+)\)/g, 'atan(($1)) / deg');
    }

    const val = math.evaluate(sanitized);

    if (typeof val === 'function') {
      return { result: 'Error', rawResult: null, error: 'Incomplete Expression' };
    }

    if (typeof val === 'object' && val !== null && 'value' in val) {
      // Handle mathjs Unit output
      return { result: formatNumber(val.value), rawResult: val.value, error: null };
    }

    if (typeof val === 'number') {
      if (isNaN(val) || !isFinite(val)) {
        return { result: 'Error', rawResult: null, error: 'Math Error' };
      }
      return { result: formatNumber(val), rawResult: val, error: null };
    }

    return { result: String(val), rawResult: val, error: null };
  } catch (err) {
    return { result: 'Error', rawResult: null, error: err.message || 'Syntax Error' };
  }
};

// Formats big numbers, floats, and removes precision artifacts like 0.1 + 0.2 = 0.30000000000000004
export const formatNumber = (num) => {
  if (num === null || num === undefined || isNaN(num)) return 'Error';

  // Fix float precision issues e.g. 0.0000000000000001
  const rounded = parseFloat(num.toFixed(10));

  if (Math.abs(rounded) > 1e12 || (Math.abs(rounded) < 1e-7 && rounded !== 0)) {
    return rounded.toExponential(6);
  }

  // Format integer or float cleanly
  const str = rounded.toString();
  const parts = str.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
};

// Unit conversions table and logic
export const UNIT_TYPES = {
  length: {
    name: 'Length',
    units: {
      m: { name: 'Meters (m)', factor: 1 },
      km: { name: 'Kilometers (km)', factor: 1000 },
      cm: { name: 'Centimeters (cm)', factor: 0.01 },
      mm: { name: 'Millimeters (mm)', factor: 0.001 },
      mi: { name: 'Miles (mi)', factor: 1609.344 },
      yd: { name: 'Yards (yd)', factor: 0.9144 },
      ft: { name: 'Feet (ft)', factor: 0.3048 },
      in: { name: 'Inches (in)', factor: 0.0254 },
    },
  },
  weight: {
    name: 'Weight / Mass',
    units: {
      kg: { name: 'Kilograms (kg)', factor: 1 },
      g: { name: 'Grams (g)', factor: 0.001 },
      mg: { name: 'Milligrams (mg)', factor: 0.000001 },
      lb: { name: 'Pounds (lbs)', factor: 0.45359237 },
      oz: { name: 'Ounces (oz)', factor: 0.0283495231 },
      t: { name: 'Metric Tons (t)', factor: 1000 },
    },
  },
  temperature: {
    name: 'Temperature',
    units: {
      c: { name: 'Celsius (°C)' },
      f: { name: 'Fahrenheit (°F)' },
      k: { name: 'Kelvin (K)' },
    },
    convert: (value, from, to) => {
      let celsius;
      if (from === 'c') celsius = value;
      else if (from === 'f') celsius = (value - 32) * (5 / 9);
      else if (from === 'k') celsius = value - 273.15;

      if (to === 'c') return celsius;
      if (to === 'f') return celsius * (9 / 5) + 32;
      if (to === 'k') return celsius + 273.15;
      return celsius;
    },
  },
  digital: {
    name: 'Digital Data',
    units: {
      B: { name: 'Bytes (B)', factor: 1 },
      KB: { name: 'Kilobytes (KB)', factor: 1024 },
      MB: { name: 'Megabytes (MB)', factor: 1024 * 1024 },
      GB: { name: 'Gigabytes (GB)', factor: 1024 * 1024 * 1024 },
      TB: { name: 'Terabytes (TB)', factor: 1024 * 1024 * 1024 * 1024 },
    },
  },
  speed: {
    name: 'Speed',
    units: {
      ms: { name: 'Meters / sec (m/s)', factor: 1 },
      kmh: { name: 'Kilometers / hr (km/h)', factor: 0.277777778 },
      mph: { name: 'Miles / hr (mph)', factor: 0.44704 },
      knot: { name: 'Knots (kt)', factor: 0.514444 },
    },
  },
};

export const convertUnits = (value, category, fromUnit, toUnit) => {
  const val = parseFloat(value);
  if (isNaN(val)) return '0';

  const catData = UNIT_TYPES[category];
  if (!catData) return '0';

  if (category === 'temperature') {
    const res = catData.convert(val, fromUnit, toUnit);
    return formatNumber(res);
  }

  const fromFactor = catData.units[fromUnit]?.factor || 1;
  const toFactor = catData.units[toUnit]?.factor || 1;

  const baseMetersOrKg = val * fromFactor;
  const targetVal = baseMetersOrKg / toFactor;
  return formatNumber(targetVal);
};

// Financial Calculators
export const calculateEMI = (principal, annualRate, tenureYears) => {
  const p = parseFloat(principal);
  const r = parseFloat(annualRate) / 12 / 100;
  const n = parseFloat(tenureYears) * 12;

  if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || n <= 0) {
    return { emi: 0, totalInterest: 0, totalPayment: 0 };
  }

  const emi = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - p;

  return {
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
  };
};

export const calculateCompoundInterest = (principal, annualRate, years, compoundsPerYear = 1) => {
  const P = parseFloat(principal);
  const r = parseFloat(annualRate) / 100;
  const t = parseFloat(years);
  const n = parseFloat(compoundsPerYear);

  if (isNaN(P) || isNaN(r) || isNaN(t) || P <= 0 || t <= 0) {
    return { amount: 0, interest: 0 };
  }

  const amount = P * Math.pow(1 + r / n, n * t);
  const interest = amount - P;

  return {
    amount: Math.round(amount),
    interest: Math.round(interest),
  };
};

export const calculateTip = (billAmount, tipPercent, peopleCount) => {
  const bill = parseFloat(billAmount);
  const tipPct = parseFloat(tipPercent);
  const people = parseInt(peopleCount, 10);

  if (
    isNaN(bill) ||
    bill <= 0 ||
    isNaN(tipPct) ||
    tipPct < 0 ||
    isNaN(people) ||
    people <= 0
  ) {
    return { tipTotal: 0, grandTotal: 0, perPerson: 0 };
  }

  const tipTotal = bill * (tipPct / 100);
  const grandTotal = bill + tipTotal;
  const perPerson = grandTotal / people;

  return {
    tipTotal: parseFloat(tipTotal.toFixed(2)),
    grandTotal: parseFloat(grandTotal.toFixed(2)),
    perPerson: parseFloat(perPerson.toFixed(2)),
  };
};

// @clause:BS-CALC:REQ-004 Solves one missing time-value-of-money variable.
export const solveTVM = ({ N, IY, PV, PMT, FV, PY = 1, timing = 'END' }) => {
  const fields = { N, IY, PV, PMT, FV };
  const unknowns = Object.entries(fields).filter(([, value]) => value === '' || value == null);
  const values = Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [
      key,
      value === '' || value == null ? null : Number(value),
    ])
  );
  const paymentsPerYear = Number(PY);
  const begin = timing === 'BGN';

  if (
    unknowns.length !== 1 ||
    !Number.isFinite(paymentsPerYear) ||
    paymentsPerYear <= 0 ||
    !['END', 'BGN'].includes(timing) ||
    Object.values(values).some((value) => value !== null && !Number.isFinite(value)) ||
    (values.N !== null && values.N <= 0)
  ) {
    return { value: null, error: 'Enter four valid TVM values and a positive payments-per-year setting.' };
  }

  const missing = unknowns[0][0];
  const rateFor = (annualRate) => annualRate / 100 / paymentsPerYear;
  const paymentFactor = (rate) => (begin ? 1 + rate : 1);
  const annuityFactor = (rate, periods) =>
    rate === 0 ? periods : (Math.pow(1 + rate, periods) - 1) / rate;
  const equation = (rate, periods) => {
    const growth = Math.pow(1 + rate, periods);
    return values.PV + values.PMT * annuityFactor(rate, periods) * paymentFactor(rate) + values.FV / growth;
  };

  if (missing === 'PV' || missing === 'FV' || missing === 'PMT') {
    const rate = rateFor(values.IY);
    const growth = Math.pow(1 + rate, values.N);
    const annuity = annuityFactor(rate, values.N) * paymentFactor(rate);
    if (!Number.isFinite(growth) || growth <= 0 || !Number.isFinite(annuity) || annuity === 0) {
      return { value: null, error: 'The TVM inputs do not produce a finite result.' };
    }
    if (missing === 'PV') return { value: -(values.PMT * annuity + values.FV / growth), error: null };
    if (missing === 'FV') return { value: -(values.PV + values.PMT * annuity) * growth, error: null };
    return { value: -(values.PV + values.FV / growth) / annuity, error: null };
  }

  if (missing === 'N') {
    const rate = rateFor(values.IY);
    if (rate === 0 && values.PMT === 0) {
      return { value: null, error: 'N cannot be solved when both the rate and payment are zero.' };
    }
    let periods = 1;
    for (let iteration = 0; iteration < 100; iteration += 1) {
      const current = equation(rate, periods);
      const delta = Math.max(1e-6, Math.abs(periods) * 1e-6);
      const derivative = (equation(rate, periods + delta) - current) / delta;
      if (!Number.isFinite(current) || !Number.isFinite(derivative) || derivative === 0) break;
      const next = periods - current / derivative;
      if (!Number.isFinite(next) || next <= 0) break;
      if (Math.abs(next - periods) < 1e-9) return { value: next, error: null };
      periods = next;
    }
    return { value: null, error: 'N could not be solved for these TVM inputs.' };
  }

  const residualAt = (annualRate) => equation(rateFor(annualRate), values.N);
  let low = -99.9999 * paymentsPerYear;
  let high = 100000;
  let lowResidual = residualAt(low);
  let highResidual = residualAt(high);
  if (!Number.isFinite(lowResidual) || !Number.isFinite(highResidual) || lowResidual * highResidual > 0) {
    return { value: null, error: 'I/Y could not be solved for these TVM inputs.' };
  }
  for (let iteration = 0; iteration < 200; iteration += 1) {
    const middle = (low + high) / 2;
    const middleResidual = residualAt(middle);
    if (!Number.isFinite(middleResidual)) return { value: null, error: 'I/Y could not be solved for these TVM inputs.' };
    if (Math.abs(middleResidual) < 1e-10) return { value: middle, error: null };
    if (lowResidual * middleResidual <= 0) {
      high = middle;
    } else {
      low = middle;
      lowResidual = middleResidual;
    }
  }
  return { value: (low + high) / 2, error: null };
};

// @clause:BS-CALC:REQ-004 Evaluates cash flows beginning with period zero.
export const calculateNPV = (cashFlows, discountRate) => {
  const rate = Number(discountRate) / 100;
  if (!Array.isArray(cashFlows) || cashFlows.length === 0 || !Number.isFinite(rate) || rate <= -1) {
    return { value: null, error: 'Enter cash flows and a valid discount rate.' };
  }
  const flows = cashFlows.map(Number);
  if (flows.some((flow) => !Number.isFinite(flow))) {
    return { value: null, error: 'Every cash flow must be a finite number.' };
  }
  const value = flows.reduce((total, flow, period) => total + flow / (1 + rate) ** period, 0);
  return Number.isFinite(value)
    ? { value, error: null }
    : { value: null, error: 'The cash flows do not produce a finite NPV.' };
};

// @clause:BS-CALC:REQ-004 Finds an annual internal rate of return for cash flows.
export const calculateIRR = (cashFlows) => {
  if (!Array.isArray(cashFlows) || cashFlows.length < 2) {
    return { value: null, error: 'Enter at least two cash flows.' };
  }
  const flows = cashFlows.map(Number);
  if (flows.some((flow) => !Number.isFinite(flow)) || !flows.some((flow) => flow < 0) || !flows.some((flow) => flow > 0)) {
    return { value: null, error: 'Cash flows must include finite positive and negative values.' };
  }
  const npvAt = (rate) => flows.reduce((total, flow, period) => total + flow / (1 + rate) ** period, 0);
  let low = -0.999999;
  let high = 1;
  let lowValue = npvAt(low);
  let highValue = npvAt(high);
  for (let expansion = 0; lowValue * highValue > 0 && expansion < 32; expansion += 1) {
    high = high * 2 + 1;
    highValue = npvAt(high);
  }
  if (!Number.isFinite(lowValue) || !Number.isFinite(highValue) || lowValue * highValue > 0) {
    return { value: null, error: 'IRR could not be solved for these cash flows.' };
  }
  for (let iteration = 0; iteration < 200; iteration += 1) {
    const middle = (low + high) / 2;
    const middleValue = npvAt(middle);
    if (!Number.isFinite(middleValue)) return { value: null, error: 'IRR could not be solved for these cash flows.' };
    if (Math.abs(middleValue) < 1e-10) return { value: middle * 100, error: null };
    if (lowValue * middleValue <= 0) {
      high = middle;
    } else {
      low = middle;
      lowValue = middleValue;
    }
  }
  return { value: ((low + high) / 2) * 100, error: null };
};

// @clause:BS-CALC:REQ-004 Computes the balance and totals after a payment count.
export const calculateAmortization = (principal, annualRate, paymentsPerYear, totalPayments, paymentsMade) => {
  const amount = Number(principal);
  const periodsPerYear = Number(paymentsPerYear);
  const term = Number(totalPayments);
  const count = Number(paymentsMade);
  const rate = Number(annualRate) / 100 / periodsPerYear;
  if (
    ![amount, periodsPerYear, term, count, rate].every(Number.isFinite) ||
    amount <= 0 ||
    periodsPerYear <= 0 ||
    term <= 0 ||
    count < 0 ||
    count > term
  ) {
    return { balance: null, principalPaid: null, interestPaid: null, error: 'Enter valid amortization inputs.' };
  }
  if (count === 0) {
    return { balance: amount, principalPaid: 0, interestPaid: 0, error: null };
  }
  const payment = rate === 0
    ? amount / term
    : (amount * rate * (1 + rate) ** term) / ((1 + rate) ** term - 1);
  const balance = rate === 0
    ? amount - payment * count
    : amount * (1 + rate) ** count - payment * (((1 + rate) ** count - 1) / rate);
  const totalPaid = payment * count;
  return {
    balance: Math.max(0, balance),
    principalPaid: amount - Math.max(0, balance),
    interestPaid: totalPaid - (amount - Math.max(0, balance)),
    error: null,
  };
};

// @clause:BS-CALC:REQ-004 Computes common straight-line or declining-balance depreciation.
export const calculateDepreciation = (cost, salvage, usefulLife, year, method = 'SL') => {
  const values = [cost, salvage, usefulLife, year].map(Number);
  const [basis, residual, life, currentYear] = values;
  if (
    values.some((value) => !Number.isFinite(value)) ||
    basis <= 0 ||
    residual < 0 ||
    residual >= basis ||
    life <= 0 ||
    currentYear < 1 ||
    currentYear > life ||
    !['SL', 'DB'].includes(method)
  ) {
    return { expense: null, bookValue: null, error: 'Enter valid depreciation inputs.' };
  }
  const straightLine = (basis - residual) / life;
  const rate = 2 / life;
  let bookValue = basis;
  let expense = 0;
  for (let period = 1; period <= currentYear; period += 1) {
    expense = method === 'SL' ? straightLine : Math.min(bookValue * rate, bookValue - residual);
    bookValue -= expense;
  }
  return { expense, bookValue, error: null };
};

// @clause:BS-CALC:REQ-004 Summarizes a set of entered observations.
export const calculateStatistics = (observations) => {
  if (!Array.isArray(observations) || observations.length === 0) {
    return { count: 0, mean: null, standardDeviation: null, error: 'Enter at least one observation.' };
  }
  const values = observations.map(Number);
  if (values.some((value) => !Number.isFinite(value))) {
    return { count: 0, mean: null, standardDeviation: null, error: 'Every observation must be finite.' };
  }
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.length < 2
    ? 0
    : values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1);
  return { count: values.length, mean, standardDeviation: Math.sqrt(variance), error: null };
};

// @clause:BS-CALC:REQ-004 Calculates a coupon bond's present value.
export const calculateBondPrice = (faceValue, couponRate, yieldRate, periodsPerYear, years) => {
  const [face, coupon, yieldPercent, payments, term] = [faceValue, couponRate, yieldRate, periodsPerYear, years].map(Number);
  if (
    ![face, coupon, yieldPercent, payments, term].every(Number.isFinite) ||
    face <= 0 ||
    payments <= 0 ||
    term <= 0 ||
    yieldPercent / 100 / payments <= -1
  ) {
    return { value: null, error: 'Enter valid bond inputs.' };
  }
  const periods = Math.round(payments * term);
  const periodicYield = yieldPercent / 100 / payments;
  const couponPayment = face * (coupon / 100) / payments;
  const value = Array.from({ length: periods }, (_, index) =>
    couponPayment / (1 + periodicYield) ** (index + 1)
  ).reduce((sum, amount) => sum + amount, face / (1 + periodicYield) ** periods);
  return Number.isFinite(value)
    ? { value, error: null }
    : { value: null, error: 'The bond inputs do not produce a finite price.' };
};

// @clause:BS-CALC:REQ-004 Calculates the elapsed whole days between two dates.
export const calculateDateDifference = (startDate, endDate) => {
  const start = Date.parse(startDate);
  const end = Date.parse(endDate);
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return { days: null, error: 'Enter two valid dates.' };
  }
  return { days: Math.round((end - start) / 86400000), error: null };
};

// @clause:BS-CALC:REQ-004 Calculates contribution margin and break-even units.
export const calculateBreakEven = (fixedCosts, unitPrice, unitCost) => {
  const [fixed, price, cost] = [fixedCosts, unitPrice, unitCost].map(Number);
  if (![fixed, price, cost].every(Number.isFinite) || fixed < 0 || price <= cost) {
    return { units: null, contribution: null, error: 'Enter costs and a unit price greater than unit cost.' };
  }
  const contribution = price - cost;
  return { units: Math.ceil(fixed / contribution), contribution, error: null };
};
