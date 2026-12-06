const rows = [
  ['2ND', 'CPT', 'N', 'I/Y', 'PV'],
  ['PMT', 'FV', 'BGN', 'CE/C', 'DEL'],
  ['7', '8', '9', '÷', '×'],
  ['4', '5', '6', '−', '+'],
  ['1', '2', '3', '0', '.'],
  ['±', '%', 'CE/C', 'DEL', 'ENTER'],
];

const fields = new Set(['N', 'I/Y', 'PV', 'PMT', 'FV']);
const actions = {
  '2ND': 'secondary',
  CPT: 'compute',
  BGN: 'begin',
  'CE/C': 'clear',
  DEL: 'backspace',
  '±': 'negate',
  '%': 'percent',
  ENTER: 'equals',
  '.': 'decimal',
};

const actionFor = (label) => {
  if (fields.has(label)) return 'field';
  if (/^\d$/.test(label)) return 'digit';
  return actions[label] ?? 'operator';
};

// @clause:after-fial:REQ-001 Presents the calculator's reference-inspired key arrangement.
// @clause:after-fial:REQ-002 Sends calculator key operations to the financial calculator.
export const FinancialKeypad = ({ onKey }) => (
  <div className="ba-keypad" aria-label="Financial calculator keypad">
    {rows.flat().map((label, index) => {
      const action = actionFor(label);
      return (
        <button
          key={`${label}-${index}`}
          type="button"
          className={`calc-btn ba-key ${/^\d$/.test(label) || label === '.' ? 'ba-key-number' : ''} ${
            action === 'field' ? 'ba-key-financial' : ''
          }`}
          aria-label={label}
          onClick={() => onKey(action, label)}
        >
          {label}
        </button>
      );
    })}
  </div>
);
