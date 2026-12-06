const TVM_FIELDS = ['N', 'I/Y', 'PV', 'PMT', 'FV'];

const asFiniteNumber = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const growthFor = (rate, periods) => Math.pow(1 + rate, periods);

const paymentFactor = (rate, periods, begin) => {
  if (Math.abs(rate) < 1e-12) return periods * (begin ? 1 + rate : 1);
  const ordinaryFactor = (growthFor(rate, periods) - 1) / rate;
  return ordinaryFactor * (begin ? 1 + rate : 1);
};

const solveByNewton = (fn, start, valid) => {
  let value = start;
  for (let iteration = 0; iteration < 100; iteration += 1) {
    const result = fn(value);
    if (!Number.isFinite(result)) return null;
    if (Math.abs(result) < 1e-9) return value;

    const step = Math.max(1e-6, Math.abs(value) * 1e-5);
    const derivative = (fn(value + step) - fn(value - step)) / (2 * step);
    if (!Number.isFinite(derivative) || Math.abs(derivative) < 1e-12) return null;

    const next = value - result / derivative;
    if (!Number.isFinite(next) || !valid(next)) return null;
    if (Math.abs(next - value) < 1e-10) return Math.abs(fn(next)) < 1e-7 ? next : null;
    value = next;
  }
  return null;
};

const equationAt = ({ PV, PMT, FV, begin }, periods, rate) => {
  const growth = growthFor(rate, periods);
  const factor = paymentFactor(rate, periods, begin);
  return PV * growth + PMT * factor + FV;
};

// @clause:after-fial:REQ-002 Solves one missing TVM value from the other four.
export const solveTVM = (values, target) => {
  if (!TVM_FIELDS.includes(target)) return null;
  const known = Object.fromEntries(
    TVM_FIELDS.filter((field) => field !== target).map((field) => [field, asFiniteNumber(values[field])])
  );
  if (Object.values(known).some((value) => value === null)) return null;

  const periods = target === 'N' ? null : known.N;
  const rate = target === 'I/Y' ? null : known['I/Y'] / 100;
  const { PV, PMT, FV } = known;
  const begin = Boolean(values.begin);

  if (target === 'N') {
    return solveByNewton(
      (n) => equationAt({ ...known, begin }, n, rate),
      asFiniteNumber(values.N) ?? 1,
      (n) => n > 0
    );
  }

  if (target === 'I/Y') {
    const result = solveByNewton(
      (periodicRate) => equationAt({ ...known, begin }, periods, periodicRate),
      0.01,
      (periodicRate) => periodicRate > -1
    );
    return result === null ? null : result * 100;
  }

  const growth = growthFor(rate, periods);
  const factor = paymentFactor(rate, periods, begin);
  if (!Number.isFinite(growth) || !Number.isFinite(factor) || growth === 0) return null;

  if (target === 'FV') return -(PV * growth + PMT * factor);
  if (target === 'PV') return -(PMT * factor + FV) / growth;
  if (target === 'PMT' && factor !== 0) return -(PV * growth + FV) / factor;
  return null;
};

export { TVM_FIELDS };
