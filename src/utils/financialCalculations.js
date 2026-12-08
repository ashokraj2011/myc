const failure = (message) => ({ ok: false, error: message });
const success = (value) => ({ ok: true, value });

const finiteNumber = (value) => {
  if (typeof value === 'string' && value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const readFiniteValues = (values, keys) => {
  const parsed = {};
  for (const key of keys) {
    const value = finiteNumber(values[key]);
    if (value === null) return null;
    parsed[key] = value;
  }
  return parsed;
};

const tvmFields = ['N', 'IY', 'PV', 'PMT', 'FV'];

const tvmBalance = ({ N, IY, PV, PMT, FV }, timing) => {
  const rate = IY / 100;
  if (rate <= -1) return NaN;
  const growth = (1 + rate) ** N;
  const annuity = rate === 0 ? N : (growth - 1) / rate;
  const paymentFactor = 1 + (timing === 'begin' ? rate : 0);
  return PV * growth + PMT * paymentFactor * annuity + FV;
};

const bisectRoot = (fn, min, max, steps = 2048) => {
  let previousX = min;
  let previousY = fn(previousX);
  if (Number.isFinite(previousY) && Math.abs(previousY) < 1e-10) return previousX;

  for (let index = 1; index <= steps; index += 1) {
    const currentX = min + ((max - min) * index) / steps;
    const currentY = fn(currentX);
    if (!Number.isFinite(currentY)) {
      previousX = currentX;
      previousY = currentY;
      continue;
    }
    if (Math.abs(currentY) < 1e-10) return currentX;
    if (Number.isFinite(previousY) && Math.sign(previousY) !== Math.sign(currentY)) {
      let low = previousX;
      let high = currentX;
      let lowValue = previousY;
      for (let iteration = 0; iteration < 100; iteration += 1) {
        const middle = (low + high) / 2;
        const middleValue = fn(middle);
        if (!Number.isFinite(middleValue)) break;
        if (Math.abs(middleValue) < 1e-10 || high - low < 1e-12) return middle;
        if (Math.sign(lowValue) === Math.sign(middleValue)) {
          low = middle;
          lowValue = middleValue;
        } else {
          high = middle;
        }
      }
    }
    previousX = currentX;
    previousY = currentY;
  }
  return null;
};

// @clause:CODEX-STORY:REQ-003 Solve any one TVM variable from the other four.
export const solveTimeValueOfMoney = (values, target, timing = 'end') => {
  if (!tvmFields.includes(target) || !['begin', 'end'].includes(timing)) {
    return failure('Choose a valid field and payment timing.');
  }
  const knownFields = tvmFields.filter((field) => field !== target);
  const known = readFiniteValues(values, knownFields);
  if (!known) return failure('Enter four finite values before solving.');

  const fullValues = { ...known, [target]: 0 };
  let result;
  if (target === 'FV' || target === 'PV' || target === 'PMT') {
    if (known.IY <= -100) return failure('I/Y must be greater than -100%.');
    const rate = known.IY / 100;
    const growth = (1 + rate) ** known.N;
    const annuity = rate === 0 ? known.N : (growth - 1) / rate;
    const paymentFactor = 1 + (timing === 'begin' ? rate : 0);
    if (target === 'FV') {
      result = -(known.PV * growth + known.PMT * paymentFactor * annuity);
    } else if (target === 'PV') {
      result = -(known.PMT * paymentFactor * annuity + known.FV) / growth;
    } else {
      result = -(known.PV * growth + known.FV) / (paymentFactor * annuity);
    }
  } else if (target === 'N') {
    if (known.IY <= -100) return failure('I/Y must be greater than -100%.');
    result = bisectRoot((N) => tvmBalance({ ...fullValues, ...known, N }, timing), 0, 1000);
  } else {
    result = bisectRoot(
      (IY) => tvmBalance({ ...fullValues, ...known, IY }, timing),
      -99.9999,
      100000
    );
  }

  return Number.isFinite(result) ? success(result) : failure('No finite solution was found.');
};

const validCashFlows = (cashFlows) => {
  if (!Array.isArray(cashFlows) || cashFlows.length < 2) return null;
  const values = cashFlows.map(finiteNumber);
  return values.every((value) => value !== null) ? values : null;
};

// @clause:CODEX-STORY:REQ-004 Discount ordered cash flows to period zero.
export const calculateNPV = (cashFlows, rate) => {
  const flows = validCashFlows(cashFlows);
  const parsedRate = finiteNumber(rate);
  if (!flows || parsedRate === null || parsedRate <= -1) {
    return failure('Enter a valid cash-flow series and a rate greater than -100%.');
  }
  const value = flows.reduce((total, flow, period) => total + flow / (1 + parsedRate) ** period, 0);
  return Number.isFinite(value) ? success(value) : failure('NPV is outside the supported numeric range.');
};

// @clause:CODEX-STORY:REQ-004 Find a rate that makes the cash-flow NPV zero.
export const calculateIRR = (cashFlows) => {
  const flows = validCashFlows(cashFlows);
  if (!flows) return failure('Enter at least two finite cash flows.');
  const root = bisectRoot(
    (rate) => flows.reduce((total, flow, period) => total + flow / (1 + rate) ** period, 0),
    -0.999999,
    1000,
    4096
  );
  return root !== null && Number.isFinite(root)
    ? success(root)
    : failure('No finite IRR solution was found.');
};

const ratioDefinitions = {
  currentRatio: {
    numerator: ['currentAssets'],
    denominator: ['currentLiabilities'],
    calculate: ({ currentAssets, currentLiabilities }) => currentAssets / currentLiabilities,
  },
  quickRatio: {
    numerator: ['cash', 'marketableSecurities', 'accountsReceivable'],
    denominator: ['currentLiabilities'],
    calculate: ({ cash, marketableSecurities, accountsReceivable, currentLiabilities }) =>
      (cash + marketableSecurities + accountsReceivable) / currentLiabilities,
  },
  debtToEquity: {
    numerator: ['totalLiabilities'],
    denominator: ['shareholdersEquity'],
    calculate: ({ totalLiabilities, shareholdersEquity }) => totalLiabilities / shareholdersEquity,
  },
  grossMargin: {
    numerator: ['revenue', 'costOfGoodsSold'],
    denominator: ['revenue'],
    calculate: ({ revenue, costOfGoodsSold }) => (revenue - costOfGoodsSold) / revenue,
  },
  netProfitMargin: {
    numerator: ['netIncome', 'revenue'],
    denominator: ['revenue'],
    calculate: ({ netIncome, revenue }) => netIncome / revenue,
  },
  returnOnAssets: {
    numerator: ['netIncome'],
    denominator: ['averageTotalAssets'],
    calculate: ({ netIncome, averageTotalAssets }) => netIncome / averageTotalAssets,
  },
  returnOnEquity: {
    numerator: ['netIncome'],
    denominator: ['averageShareholdersEquity'],
    calculate: ({ netIncome, averageShareholdersEquity }) =>
      netIncome / averageShareholdersEquity,
  },
};

// @clause:CODEX-STORY:REQ-005 Calculate the selected ratio from its defined inputs.
export const calculateFinancialRatio = (ratio, values) => {
  const definition = ratioDefinitions[ratio];
  if (!definition) return failure('Choose a supported financial ratio.');
  const required = [...new Set([...definition.numerator, ...definition.denominator])];
  const parsed = readFiniteValues(values, required);
  if (!parsed) return failure('Enter finite values for the selected ratio.');
  if (definition.denominator.some((key) => parsed[key] === 0)) {
    return failure('The selected ratio requires a nonzero denominator.');
  }
  const value = definition.calculate(parsed);
  return Number.isFinite(value) ? success(value) : failure('The ratio is outside the supported numeric range.');
};
