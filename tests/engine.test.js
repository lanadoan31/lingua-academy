const test = require('node:test');
const assert = require('node:assert');
const E = require('../src/engine.js');
const manifest = require('../content/fr/curriculum.json');
const day1 = require('../content/fr/a1/week-01/day-01.json');
const contentDays = { [day1.id]: day1 };
const NOW = Date.UTC(2026, 10, 29, 9, 0, 0);

test('normalisation ignores harmless differences', () => {
  assert.equal(E.gradeText('  je M’APPELLE   minh ', ["Je m'appelle Minh."]), 'correct');
  assert.equal(E.gradeText('Bonne journée\u202F!', ['Bonne journée !']), 'correct');
  assert.equal(E.gradeText('Bonsoir monsieur je m\'appelle Minh', ['Bonsoir, monsieur. Je m’appelle Minh.']), 'correct');
});
test('normalisation keeps meaningful distinctions', () => {
  assert.equal(E.gradeText('etes', ['êtes']), 'accent');
  assert.equal(E.gradeText('appellez', ['appelez']), 'incorrect');
  assert.equal(E.gradeText('je me appelle Hugo', ['Je m’appelle Hugo.']), 'incorrect');
  assert.equal(E.gradeText('Bon journée', ['Bonne journée !']), 'incorrect');
  assert.equal(E.gradeText('', ['x']), 'empty');
  // decomposed Unicode é equals composed é
  assert.equal(E.gradeText('e\u0302tes', ['êtes']), 'correct');
});
test('sentence ordering is exact', () => {
  assert.equal(E.gradeOrder(['Comment', 'tu', 't’appelles', '?'], ['Comment', 'tu', 't’appelles', '?']), 'correct');
  assert.equal(E.gradeOrder(['tu', 'Comment', 't’appelles', '?'], ['Comment', 'tu', 't’appelles', '?']), 'incorrect');
});

test('FSRS: first review sets stability by rating and schedules', () => {
  const good = E.fsrsReview(null, 3, NOW);
  assert.equal(good.reps, 1);
  assert.equal(Math.round((good.due - NOW) / E.DAY), 4);
  const again = E.fsrsReview(null, 1, NOW);
  assert.ok(again.due - NOW < E.DAY, 'Again comes back in the same session');
  const easy = E.fsrsReview(null, 4, NOW);
  assert.ok(easy.due > good.due);
});
test('FSRS: successful reviews grow stability, lapses shrink it, history recorded', () => {
  let c = E.fsrsReview(null, 3, NOW);
  const s1 = c.s;
  c = E.fsrsReview(c, 3, c.due);
  assert.ok(c.s > s1);
  const s2 = c.s;
  c = E.fsrsReview(c, 1, c.due);
  assert.ok(c.s < s2);
  assert.equal(c.lapses, 1);
  assert.equal(c.history.length, 3);
});
test('vocabulary is not mastered after one correct answer', () => {
  const c = E.fsrsReview(null, 4, NOW);
  assert.notEqual(E.cardState(c, NOW), 'mastered');
});

test('time zones: local date key differs across zones', () => {
  const t = Date.UTC(2026, 10, 29, 23, 30);
  assert.equal(E.localDateKey(t, 'UTC'), '2026-11-29');
  assert.equal(E.localDateKey(t, 'Asia/Ho_Chi_Minh'), '2026-11-30');
});

function plan(budget, extra = {}) {
  return E.buildPlan(Object.assign({ budget, manifest, contentDays, progress: {}, startWeek: 1, dueCount: 0, openMistakes: 0, date: '2026-11-29' }, extra));
}
test('daily budget: required minutes never exceed the selected duration', () => {
  for (const b of [45, 60]) for (const due of [0, 5, 40]) for (const m of [0, 9]) {
    const p = plan(b, { dueCount: due, openMistakes: m });
    const req = p.tasks.filter(t => t.required).reduce((a, t) => a + t.minutes, 0);
    assert.ok(req <= b, `budget ${b} due ${due}: ${req}`);
    assert.equal(req, p.requiredMinutes);
  }
});
test('planner defers activities that do not fit instead of dropping them', () => {
  const p = plan(60, { dueCount: 40 });
  const deferred = p.tasks.filter(t => t.deferred && t.kind === 'lesson');
  assert.ok(deferred.length > 0);
  const lessonKeys = p.tasks.filter(t => t.kind === 'lesson').length;
  assert.equal(lessonKeys, day1.activities.length);
});
test('curriculum position does not advance with the calendar and never skips unavailable content', () => {
  const pos = E.currentPosition(manifest, contentDays, {}, 1);
  assert.equal(pos.id, 'fr-a1-w01-d01');
  const done = { [day1.id]: { done: Object.fromEntries(day1.activities.map(a => [a.id, true])) } };
  const next = E.currentPosition(manifest, contentDays, done, 1);
  assert.equal(next.id, 'fr-a1-w01-d02');
  assert.equal(next.available, false);
  const p = plan(60, { progress: done });
  assert.equal(p.tasks[0].kind, 'unavailable');
});
test('learner starting at A1 is placed at week 13 (content not yet available)', () => {
  const pos = E.currentPosition(manifest, contentDays, {}, E.LEVEL_START_WEEK.a1);
  assert.equal(pos.week, 13);
  assert.equal(pos.available, false);
});
test('replanning preserves completed activities', () => {
  const p1 = plan(60);
  p1.tasks[0].done = true;
  const progress = { [day1.id]: { done: { [p1.tasks[0].actId]: true } } };
  const p2 = E.mergePlan(p1, plan(60, { progress }));
  assert.ok(p2.tasks.find(t => t.key === p1.tasks[0].key && t.done));
});

test('competency evidence is provisional until enough items and sessions', () => {
  assert.equal(E.competencySummary({ a: 10, c: 10, sessions: ['d1'] }).status, 'provisional');
  assert.equal(E.competencySummary({ a: 30, c: 27, sessions: ['a', 'b', 'c'] }).status, 'mastered');
  assert.equal(E.competencySummary(null).status, 'none');
});
test('DELF readiness never claims readiness without independent writing and speaking', () => {
  const mocks = [{ total: 80, listening: 20, reading: 20, writing: 20, speaking: 20 }, { total: 75, listening: 19, reading: 19, writing: 19, speaking: 18 }];
  assert.equal(E.delfReadiness({ level: 'pre-a1' }), 1);
  assert.equal(E.delfReadiness({ level: 'b1' }), 2);
  assert.equal(E.delfReadiness({ level: 'b2', b2MilestonePassed: false }), 3);
  assert.equal(E.delfReadiness({ level: 'b2', b2MilestonePassed: true, mocks: [] }), 5);
  assert.equal(E.delfReadiness({ level: 'b2', b2MilestonePassed: true, mocks: [{ total: 60, listening: 15, reading: 15, writing: 15, speaking: 15 }] }), 4);
  assert.equal(E.delfReadiness({ level: 'b2', b2MilestonePassed: true, mocks, external: [], now: NOW }), 6);
  assert.equal(E.delfReadiness({ level: 'b2', b2MilestonePassed: true, mocks, now: NOW, external: [{ skill: 'writing', date: NOW }] }), 6);
  assert.equal(E.delfReadiness({ level: 'b2', b2MilestonePassed: true, mocks, now: NOW, external: [{ skill: 'writing', date: NOW }, { skill: 'speaking', date: NOW }] }), 7);
});
test('content: every noun shows gender and article; Day 1 fits both budgets', () => {
  day1.vocabulary.filter(v => v.pos === 'noun').forEach(v => { assert.ok(v.gender && v.article); });
  assert.ok(day1.activities.reduce((a, x) => a + x.minutes[45], 0) <= 45);
  assert.ok(day1.activities.reduce((a, x) => a + x.minutes[60], 0) <= 60);
});

// ---------- Progress files ----------
const sampleState = () => ({ schema: 1, prefs: { ui: 'vi', expl: 'en', minutes: 45, startLevel: 'pre-a1' }, progress: { 'fr-a1-w01-d01': { done: { 'w01d01-vocab': 1 } } },
  cards: { 'v-bonjour': { reps: 2, s: 3, d: 5, due: 0 }, 'v-new': { reps: 0 } }, stats: {}, mistakes: { a: { resolved: null }, b: { resolved: 5 } }, plans: {}, log: {},
  completedDays: { 'fr-a1-w01-d01': 1 }, writing: [], speaking: [], external: [], reports: [{ note: 'x' }], events: [], active: { queue: [] } });

test('progress export round-trips and leaves out the unfinished lesson', () => {
  const file = JSON.parse(JSON.stringify(E.exportState(sampleState(), Date.UTC(2026, 10, 30))));
  assert.strictEqual(file.format, E.PROGRESS_FORMAT);
  assert.strictEqual(file.data.active, undefined);
  assert.deepStrictEqual(file.data.reports, [{ note: 'x' }]);
  const r = E.readProgressFile(file);
  assert.ok(r.ok);
  assert.strictEqual(r.state.active, null);
  assert.deepStrictEqual(r.state.progress, sampleState().progress);
  assert.deepStrictEqual(r.summary, { sessions: 1, words: 1, mistakes: 1, exportedAt: Date.UTC(2026, 10, 30) });
});

test('progress import rejects foreign, damaged, newer or empty files', () => {
  const file = E.exportState(sampleState(), 0);
  assert.deepStrictEqual(E.readProgressFile(null), { ok: false, error: 'invalid' });
  assert.deepStrictEqual(E.readProgressFile([1, 2]), { ok: false, error: 'invalid' });
  assert.strictEqual(E.readProgressFile(Object.assign({}, file, { format: 'other-app' })).error, 'invalid');
  assert.strictEqual(E.readProgressFile(Object.assign({}, file, { schema: 2 })).error, 'newer');
  assert.strictEqual(E.readProgressFile(Object.assign({}, file, { data: Object.assign({}, file.data, { cards: [] }) })).error, 'invalid');
  assert.strictEqual(E.readProgressFile(Object.assign({}, file, { data: Object.assign({}, file.data, { writing: {} }) })).error, 'invalid');
  assert.strictEqual(E.readProgressFile(Object.assign({}, file, { data: Object.assign({}, file.data, { prefs: null }) })).error, 'invalid');
  assert.strictEqual(E.readProgressFile({ format: E.PROGRESS_FORMAT, schema: 1 }).error, 'invalid');
});

test('progress import also accepts a raw saved state copied from storage', () => {
  const r = E.readProgressFile(sampleState());
  assert.ok(r.ok);
  assert.strictEqual(r.summary.exportedAt, null);
  assert.strictEqual(r.state.active, null);
});
