const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Evaluate the production hand evaluator without starting its browser UI.
const source = fs.readFileSync(path.join(__dirname, '../dist/app.js'), 'utf8');
const begin = source.indexOf('function winning(');
const end = source.indexOf('function value(', begin);
assert(begin >= 0 && end > begin, 'Cannot locate the production hand evaluator');
const context = vm.createContext({});
vm.runInContext(source.slice(begin, end), context);
const wins = hand => context.winning(hand);

test('four sets and a pair, including an honor triplet, win', () => {
  assert(wins([0,1,2,9,10,11,18,19,20,27,27,27,31,31]));
});
test('seven distinct pairs win', () => {
  assert(wins([0,0,1,1,2,2,9,9,10,10,27,27,31,31]));
});
test('sequences cannot cross suit boundaries', () => {
  assert(!wins([7,8,9,10,11,12,18,19,20,27,27,27,31,31]));
});
test('honors do not form numbered sequences', () => {
  assert(!wins([0,1,2,9,10,11,18,19,20,27,28,29,31,31]));
});
test('an incomplete hand cannot win', () => {
  assert(!wins([0,1,2]));
  assert(!wins([0,1,2,9,10,11,18,19,20,27,27,31,31,33]));
});
test('finding a valid grouping can require trying a different pair', () => {
  assert(wins([0,0,0,1,1,1,2,2,2,3,4,5,6,6]));
});
