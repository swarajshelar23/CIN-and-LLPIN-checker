// Pure parsing logic: no page code, so it can be tested with Node.
const STATES = {
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh', AS:'Assam',
  BR:'Bihar', CH:'Chandigarh', CG:'Chhattisgarh', CT:'Chhattisgarh', DD:'Daman and Diu',
  DL:'Delhi', DN:'Dadra and Nagar Haveli', GA:'Goa', GJ:'Gujarat', HP:'Himachal Pradesh',
  HR:'Haryana', JH:'Jharkhand', JK:'Jammu and Kashmir', KA:'Karnataka', KL:'Kerala',
  LA:'Ladakh', LD:'Lakshadweep', MH:'Maharashtra', ML:'Meghalaya', MN:'Manipur',
  MP:'Madhya Pradesh', MZ:'Mizoram', NL:'Nagaland', OR:'Odisha', OD:'Odisha', PB:'Punjab',
  PY:'Puducherry', RJ:'Rajasthan', SK:'Sikkim', TG:'Telangana', TS:'Telangana',
  TN:'Tamil Nadu', TR:'Tripura', UP:'Uttar Pradesh', UK:'Uttarakhand', UR:'Uttarakhand', UT:'Uttarakhand',
  WB:'West Bengal',
  // Codes named after a Registrar of Companies office rather than a state
  PN:'Maharashtra', TZ:'Tamil Nadu', MR:'Maharashtra', ME:'Maharashtra',
  DC:'Delhi', UW:'Uttar Pradesh', WR:'West Bengal'
};
const TYPES = {
  PLC:'Public limited company', PTC:'Private limited company', OPC:'One person company',
  GOI:'Government of India company', SGC:'State government company',
  NPL:'Not-for-profit company', FTC:'Subsidiary of a foreign company (private)',
  FLC:'Financial lease company (public)', PLN:'Public limited Nidhi company', GAP:'General association (public)',
  GAT:'General association (private)', ULL:'Public company with unlimited liability',
  ULT:'Private company with unlimited liability'
};

function checkCIN(id, thisYear) {
  const errors = [];
  if (id.length !== 21) {
    const hint = id.length === 20 && id.slice(12, 15) === 'OPC' ? ' The last digit may have wrapped to the next line.' : '';
    return { kind:'Company', errors:[`A CIN has 21 characters. This has ${id.length}.${hint}`] };
  }
  const part = (a, b) => id.slice(a, b);
  const [listing, industry, state, year, type, reg] =
    [part(0,1), part(1,6), part(6,8), part(8,12), part(12,15), part(15,21)];
  if (!/^[LU]$/.test(listing)) errors.push(`Character 1 must be L or U, not “${listing}”.`);
  if (!/^\d{5}$/.test(industry)) errors.push(`Characters 2–6 (industry code) must be digits, not “${industry}”.`);
  if (!STATES[state]) errors.push(`Characters 7–8: “${state}” is not a known state code.`);
  if (!/^\d{4}$/.test(year)) errors.push(`Characters 9–12 (year) must be digits, not “${year}”.`);
  else if (+year < 1850 || +year > thisYear) errors.push(`Characters 9–12: ${year} is not a possible incorporation year.`);
  if (!TYPES[type]) errors.push(`Characters 13–15: “${type}” is not a known company type.`);
  if (!/^\d{6}$/.test(reg)) errors.push(`Characters 16–21 (registration number) must be digits, not “${reg}”.`);
  return {
    kind:'Company', errors,
    listed: listing === 'L' ? 'Listed' : listing === 'U' ? 'Unlisted' : '',
    state: STATES[state], year, type: TYPES[type],
    parts: [listing, industry, state, year, type, reg]
  };
}

function check(raw, thisYear = new Date().getFullYear()) {
  const id = raw.toUpperCase().replace(/\s/g, '');
  let r;
  if (/^[A-Z]{3}-\d{4}$/.test(id)) r = { kind:'LLP', errors:[] };
  else if (/^[A-Z]{3}\d{4}$/.test(id)) r = { kind:'LLP', errors:[`Add the hyphen: ${id.slice(0,3)}-${id.slice(3)}`] };
  else if (/^F\d{5}$/.test(id)) r = { kind:'Foreign company', errors:['This looks like a foreign company number (FCRN). This page checks only CINs and LLPINs.'] };
  else if (id.length < 12) r = { kind:'Unknown', errors:['Not a CIN (21 characters) or an LLPIN (like AAA-1234).'] };
  else r = checkCIN(id, thisYear);
  return { id, ...r, valid: r.errors.length === 0 };
}

// Does a word look like an attempt at a number? Typos must still be reported, not skipped.
const looksLikeId = t =>
  /^([A-Z]{3}-?\d{4}|F\d{5})$/.test(t) || /^[LU]\d{5}/.test(t) ||
  (t.length >= 15 && /^[A-Z0-9]+$/.test(t) && t.replace(/\D/g, '').length >= 8);

// A line may be one number, several, or a whole table row with a name beside the number.
function checkLine(line) {
  const whole = check(line);
  if (whole.valid) return [whole];
  const words = line.split(/[\s,;|]+/).filter(Boolean);
  const clean = w => w.toUpperCase().replace(/^[^A-Z0-9]+|[^A-Z0-9]+$/g, '');
  const ids = words.filter(w => looksLikeId(clean(w)));
  if (!ids.length) return [whole];
  const ignored = words.filter(w => !ids.includes(w)).join(' ');
  return ids.map((w, i) => ({ ...check(clean(w)), ignored: i ? '' : ignored }));
}

const checkList = text => text.split(/\n+/).map(l => l.trim()).filter(Boolean).flatMap(checkLine);

if (typeof module !== 'undefined') module.exports = { check, checkList };