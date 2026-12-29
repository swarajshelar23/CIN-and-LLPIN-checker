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
