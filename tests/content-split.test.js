// The app ships an outline of every authored day in src/content.bundle.js and the full lessons in
// src/content-weeks/week-NN.js. These tests check that the two agree and that the rules the loader
// relies on (step IDs start with their week, every word maps to its week) hold for all content.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'src/content.bundle.js'), 'utf8'), ctx);
const C = ctx.window.LINGUA_CONTENT;
const weekDir = path.join(root, 'src/content-weeks');
const files = fs.readdirSync(weekDir).filter(f => /^week-\d{2}\.js$/.test(f)).sort();
files.forEach(f => vm.runInContext(fs.readFileSync(path.join(weekDir, f), 'utf8'), ctx));

test('one week file per authored week, and each registers its own week', () => {
  assert.deepStrictEqual(files.map(f => +f.slice(5, 7)), Array.from(C.weeks));
  assert.deepStrictEqual(Object.keys(C.weekData).map(Number).sort((a, b) => a - b), Array.from(C.weeks));
  for (const [w, days] of Object.entries(C.weekData)) for (const d of Object.values(days)) assert.strictEqual(d.week, +w, d.id);
});

test('the outline matches the full lessons (same days, activities, order and minutes)', () => {
  const full = Object.assign({}, ...Object.values(C.weekData));
  assert.deepStrictEqual(Object.keys(C.days).sort(), Object.keys(full).sort());
  for (const [id, o] of Object.entries(C.days)) {
    const d = full[id];
    assert.ok(o.outline && !o.vocabulary, `${id}: outline should not carry lesson content`);
    assert.deepStrictEqual(o.activities.map(a => [a.id, a.type, a.minutes[45], a.minutes[60]]), d.activities.map(a => [a.id, a.type, a.minutes[45], a.minutes[60]]), id);
    assert.deepStrictEqual(o.title, d.title, id);
    assert.strictEqual(o.reviewStatus, d.reviewStatus, id);
  }
});

test('step IDs start with their week, so mistakes can be traced to the file that holds them', () => {
  for (const days of Object.values(C.weekData)) for (const d of Object.values(days)) for (const a of d.activities) for (const s of a.steps) {
    assert.strictEqual(+(/^w(\d+)d/.exec(s.id) || [])[1], d.week, s.id);
  }
});

test('every vocabulary ID maps to the week that teaches it', () => {
  let n = 0;
  for (const days of Object.values(C.weekData)) for (const d of Object.values(days)) for (const v of d.vocabulary) { assert.strictEqual(C.vocabWeek[v.id], d.week, v.id); n++; }
  assert.strictEqual(Object.keys(C.vocabWeek).length, n);
});
