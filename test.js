const test = require('node:test');
const assert = require('node:assert');
const { check, checkList } = require('./cin.js');

test('valid CIN', () => {
  const r = check('L17110MH1973PLC019786', 2026);
  assert.ok(r.valid);
  assert.deepStrictEqual([r.listed, r.state, r.year], ['Listed', 'Maharashtra', '1973']);
});
test('lowercase and spaces are cleaned', () => assert.ok(check(' l17110mh1973plc019786 ').valid));
test('LLPIN', () => assert.strictEqual(check('AAA-1234').kind, 'LLP'));
test('every fault is reported', () => assert.strictEqual(check('X17110XX2999ABC019786', 2026).errors.length, 4));
test('wrong length', () => assert.match(check('L17110MH1973PLC01978').errors[0], /has 20/));
test('list splitting', () => assert.strictEqual(checkList('AAA-1234,\n\nAAB-1234;').length, 2));
test('Registrar office codes seen on real CINs', () => {
  for (const c of ['PN','TZ','UT','MR','ME','DC','UW','WR'])
    assert.ok(check(`U01110${c}2026PTC029714`, 2026).valid, c);
});
test('Nidhi company type', () => assert.ok(check('U64920DL2023PLN424543', 2026).valid));
test('number is picked out of a table row', () => {
  const [r, extra] = checkList('4\tAC5777353\tU66300GJ2024PTC153851\tBAKHA INVEST ADVISORS PRIVATE LIMITED');
  assert.ok(r.valid && !extra);
  assert.match(r.ignored, /BAKHA/);
});
test('a mistyped number in a row is still reported', () =>
  assert.strictEqual(checkList('ADD-7377 NAME U66300GJ2024PTC15385').filter(r => !r.valid).length, 1));
test('a CIN typed with spaces stays one entry', () =>
  assert.strictEqual(checkList('L17110 MH 1973 PLC 019786').length, 1));