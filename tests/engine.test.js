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
  assert.equal(E.gradeOrder(['tu', 't’appelles', 'Comment', '?'], ['Comment', 'tu', 't’appelles', '?'], [['Tu', 't’appelles', 'comment', '?']]), 'correct', 'an alternative order is accepted');
  assert.equal(E.gradeOrder(['t’appelles', 'Tu', 'comment', '?'], ['Comment', 'tu', 't’appelles', '?'], [['Tu', 't’appelles', 'comment', '?']]), 'incorrect');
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

// ---------- Scored assessments ----------
const w04d06 = require('../content/fr/a1/week-04/day-06.json');
test('assessments: the twelve checkpoint and milestone weeks, each scored on its day 6', () => {
  const list = E.assessmentWeeks(manifest);
  assert.deepEqual(list.map(x => x.week), [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48]);
  assert.equal(list[0].dayId, 'fr-a1-w04-d06');
  assert.equal(list[0].prepDays.length, 5);
});
test('assessments: only items the app can grade are scored', () => {
  const items = E.gradedItems(w04d06);
  assert.ok(items.length >= 10);
  const types = new Set();
  w04d06.activities.forEach(a => a.steps.forEach(s => { if (items.some(i => i.id === s.id)) types.add(s.ex.type); }));
  types.forEach(x => assert.ok(['mcq', 'text', 'order'].includes(x)));
});
test('assessments: score, per-skill scores, pass rule and weak topics', () => {
  const items = [
    { id: 'a', competency: 'grammar', topic: 'x' }, { id: 'b', competency: 'grammar', topic: 'x' }, { id: 'c', competency: 'grammar', topic: 'y' },
    { id: 'd', competency: 'reading', topic: 'z' }, { id: 'e', competency: 'reading', topic: 'z' }, { id: 'f', competency: 'reading', topic: 'z' },
    { id: 'g', competency: 'vocabulary', topic: 'v' }, { id: 'h', competency: 'vocabulary', topic: 'v' }];
  const all = Object.fromEntries(items.map(i => [i.id, true]));
  const r1 = E.scoreAssessment(items, all);
  assert.equal(r1.pct, 1); assert.equal(r1.passed, true); assert.deepEqual(r1.weak, []);
  // 6/8 = 75 % overall, but reading at 1/3 is below the per-skill target → not passed.
  const r2 = E.scoreAssessment(items, Object.assign({}, all, { d: false, e: false }));
  assert.equal(r2.c, 6); assert.equal(r2.skills.reading.a, 3); assert.equal(r2.passed, false);
  assert.deepEqual(r2.weak, [{ topic: 'z', n: 2 }]);
  // A skill with fewer than three items never blocks a pass on its own.
  const r3 = E.scoreAssessment(items, Object.assign({}, all, { g: false }));
  assert.equal(r3.skills.vocabulary.pct, 0.5); assert.equal(r3.passed, true);
  // An unfinished test (less than 90 % of items answered) is never a pass.
  const part = { a: true, b: true, c: true, d: true, e: true, f: true };
  const r4 = E.scoreAssessment(items, part);
  assert.equal(r4.complete, false); assert.equal(r4.passed, false);
});
test('assessments: latest, best and passed per week', () => {
  const s = E.assessmentSummary([{ week: 4, at: 1, pct: 0.5, passed: false }, { week: 4, at: 2, pct: 0.9, passed: true }, { week: 4, at: 3, pct: 0.7, passed: false }]);
  assert.equal(s[4].tries, 3); assert.equal(s[4].latest.at, 3); assert.equal(s[4].best.pct, 0.9); assert.equal(s[4].passed, true);
});
test('progress files keep assessment results', () => {
  const r = E.readProgressFile({ format: E.PROGRESS_FORMAT, schema: 1, data: { prefs: { minutes: 45 }, assessments: [{ week: 4 }] } });
  assert.equal(r.ok, true); assert.equal(r.state.assessments.length, 1);
  assert.equal(E.readProgressFile({ format: E.PROGRESS_FORMAT, schema: 1, data: { prefs: { minutes: 45 }, assessments: {} } }).ok, false);
});
test('mock exams: parts scaled to /25, self-scores, DELF rule and course target', () => {
  assert.deepEqual(E.mockPart(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], { a: true, b: true, c: false, d: true, e: true, f: true }), { c: 5, a: 6, total: 8, score: 15.5 });
  assert.equal(E.mockSelf('writing', { task: 4, coherence: 3.5, socioling: 4, lexis: 3, morphosyntax: 3 }), 17.5);
  assert.equal(E.mockSelf('writing', { task: 4, coherence: 3.5, socioling: 4, lexis: 3 }), null); // a criterion missing
  assert.equal(E.mockSelf('speaking', { monologue: 6, debate: 3, lexis: 3, morphosyntax: 3, phonology: 3 }), null); // over 5
  assert.equal(E.mockSelf('speaking', { monologue: 3.2, debate: 3, lexis: 3, morphosyntax: 3, phonology: 3 }), null); // not a half step
  const full = E.mockTotals({ listening: { score: 15.5 }, reading: { score: 20 }, writing: { score: 17.5 }, speaking: { score: 18 } });
  assert.equal(full.complete, true); assert.equal(full.total, 71); assert.equal(full.ruleMet, true); assert.equal(full.target, true);
  const elim = E.mockTotals({ listening: { score: 4.5 }, reading: { score: 25 }, writing: { score: 20 }, speaking: { score: 20 } });
  assert.equal(elim.total, 69.5); assert.equal(elim.ruleMet, false); assert.equal(elim.target, false);
  const part = E.mockTotals({ listening: { score: 20 }, reading: { score: 20 }, writing: null, speaking: null });
  assert.equal(part.complete, false); assert.equal(part.total, null); assert.equal(part.ruleMet, false);
});
test('mock exams point at existing DELF-format activities with graded items', () => {
  E.MOCKS.forEach(m => Object.entries(m.parts).forEach(([skill, actId]) => {
    const day = require(`../content/fr/source/${actId.slice(0, 6)}.js`);
    const a = day.activities.find(x => x.id === actId);
    assert.ok(a, actId);
    const graded = a.steps.filter(s => s.kind === 'ex' && ['mcq', 'text', 'order'].includes(s.ex.type)).length;
    const prod = a.steps.filter(s => s.kind === 'write' || s.kind === 'speak').length;
    if (skill === 'listening' || skill === 'reading') assert.ok(graded >= 6, actId + ' graded ' + graded);
    else assert.ok(prod >= 1, actId + ' has no production step');
  }));
});
test('placement: levels in order, stop at the first not passed, suggest the last passed', () => {
  const band = (level, p) => ({ level, items: Array.from({ length: 8 }, (_, i) => ({ step: { id: p + i } })) });
  const PL = { passMark: 6, bands: [band('a1', 'a'), band('a2', 'b'), band('b1', 'c'), band('b2', 'd')] };
  const ans = (p, n) => Object.fromEntries(Array.from({ length: 8 }, (_, i) => [p + i, i < n]));
  assert.deepEqual(E.placementResult(PL, {}), { bands: [], level: 'pre-a1' });
  let r = E.placementResult(PL, ans('a', 5));
  assert.equal(r.level, 'pre-a1'); assert.equal(r.bands.length, 1); assert.equal(r.bands[0].passed, false);
  r = E.placementResult(PL, Object.assign(ans('a', 8), ans('b', 6), ans('c', 2)));
  assert.equal(r.level, 'a2'); assert.deepEqual(r.bands.map(b => b.passed), [true, true, false]);
  // Answers to a later level after a failed one are ignored: the test stops there.
  r = E.placementResult(PL, Object.assign(ans('a', 8), ans('b', 3), ans('c', 8)));
  assert.equal(r.level, 'a1'); assert.equal(r.bands.length, 2);
  r = E.placementResult(PL, Object.assign(ans('a', 8), ans('b', 8), ans('c', 8), ans('d', 6)));
  assert.equal(r.level, 'b2');
});
test('placement content: every item is a bundled multiple-choice step of its level', () => {
  const src = require('../content/fr/source/_placement.js');
  const bandWeeks = { a1: [1, 12], a2: [13, 24], b1: [25, 40], b2: [41, 48] };
  src.bands.forEach(b => {
    assert.equal(b.items.length, 8, b.level);
    b.items.forEach(id => {
      const w = +id.slice(1, 3); assert.ok(w >= bandWeeks[b.level][0] && w <= bandWeeks[b.level][1], id + ' outside ' + b.level);
      const day = require(`../content/fr/source/${id.slice(0, 6)}.js`);
      const st = day.activities.flatMap(a => a.steps).find(s => s.id === id);
      assert.ok(st && st.kind === 'ex' && st.ex.type === 'mcq', id);
    });
  });
});
test('extension weeks: scope of a test, sessions from weak topics then weak skills', () => {
  assert.deepEqual(E.assessmentScope(8, 'checkpoint'), [5, 6, 7, 8]);
  assert.deepEqual(E.assessmentScope(24, 'milestone'), Array.from({ length: 12 }, (_, i) => 13 + i));
  assert.deepEqual(E.assessmentScope(48, 'milestone').length, 8);
  const items = [];
  for (let w = 5; w <= 8; w++) for (let i = 0; i < 5; i++) {
    items.push({ id: `w0${w}-art-${i}`, topic: 'articles', comp: 'grammar', week: w });
    items.push({ id: `w0${w}-num-${i}`, topic: 'numbers', comp: 'vocabulary', week: w });
  }
  items.push({ id: 'w05-rare-0', topic: 'rare', comp: 'reading', week: 5 });
  const result = { weak: [{ topic: 'articles', n: 3 }, { topic: 'rare', n: 1 }], skills: { grammar: { a: 10, pct: 0.5 }, vocabulary: { a: 10, pct: 0.6 }, reading: { a: 4, pct: 0.9 } } };
  const s = E.buildExtension(result, items, ['w05-art-0']);
  // articles (topic, 12 of 20), rare dropped (1 item), grammar (skill: the 8 article items left), vocabulary (skill).
  assert.deepEqual(s.map(x => x.focus), [{ topic: 'articles' }, { comp: 'grammar' }, { comp: 'vocabulary' }]);
  assert.equal(s[1].ids.length, 8);
  assert.equal(s[0].ids.length, 12); assert.equal(s[0].ids[0], 'w05-art-0'); // the open mistake comes first
  assert.equal(s[0].ids[1].slice(0, 3), 'w08');                              // then the most recent weeks
  assert.equal(new Set(s.flatMap(x => x.ids)).size, s.reduce((n, x) => n + x.ids.length, 0)); // no item twice
  assert.ok(s.every(x => x.done === null));
  assert.deepEqual(E.buildExtension({ weak: [], skills: {} }, items, []), []);
});
test('calendar file: weekly study event, first study day, escaping, folding, exam date', () => {
  const base = { days: [1, 3, 5], time: '19:00', minutes: 60, startDate: '2026-12-05', summary: 'Français, 60 min', description: 'a;b', alarm: 'Time', now: Date.UTC(2026, 11, 2) };
  const s = E.icsCalendar(base);
  assert.ok(s.startsWith('BEGIN:VCALENDAR\r\n') && s.endsWith('END:VCALENDAR\r\n'));
  assert.match(s, /\r\nDTSTART:20261207T190000\r\n/);          // 5 Dec 2026 is a Saturday: first study day is Monday 7
  assert.match(s, /\r\nRRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR\r\n/);
  assert.match(s, /\r\nDURATION:PT60M\r\n/); assert.match(s, /\r\nTRIGGER:-PT10M\r\n/);
  assert.match(s, /SUMMARY:Français\\, 60 min/); assert.ok(s.includes('DESCRIPTION:a\\;b'));
  assert.ok(!/DTSTART;VALUE=DATE/.test(s));
  const long = E.icsCalendar(Object.assign({}, base, { description: 'é'.repeat(100), examDate: '2027-11-20', examSummary: 'DELF B2' }));
  long.split('\r\n').forEach(l => assert.ok(Buffer.byteLength(l) <= 75, 'line over 75 octets: ' + l));
  assert.match(long, /DTSTART;VALUE=DATE:20271120\r\nDTEND;VALUE=DATE:20271121/);
  assert.equal(E.icsCalendar(Object.assign({}, base, { days: [] })), null);
});
test('text of the day: same all day, varies across days, null when empty', () => {
  const c = Array.from({ length: 40 }, (_, i) => ({ actId: 'a' + i, week: i + 1 }));
  assert.equal(E.textOfDay(c, '2026-12-02'), E.textOfDay(c, '2026-12-02'));
  const days = Array.from({ length: 30 }, (_, i) => E.textOfDay(c, `2026-11-${String(i + 1).padStart(2, '0')}`).actId);
  assert.ok(new Set(days).size >= 15, 'too little variety: ' + new Set(days).size);
  assert.equal(E.textOfDay([], '2026-12-02'), null);
});
test('backup reminder: after 6 sessions or a week since the last copy, never while snoozed', () => {
  const DAY = 864e5, now = Date.UTC(2026, 11, 3);
  const days = (n, ago) => Array.from({ length: n }, (_, i) => now - ago * DAY + i);
  assert.equal(E.backupDue({ completed: [], lastAt: null, now }), false);                 // new learner
  assert.equal(E.backupDue({ completed: days(5, 1), lastAt: null, now }), false);         // 5 recent sessions
  assert.equal(E.backupDue({ completed: days(6, 1), lastAt: null, now }), true);          // 6 sessions
  assert.equal(E.backupDue({ completed: days(2, 8), lastAt: null, now }), true);          // first session a week ago
  assert.equal(E.backupDue({ completed: days(6, 3), lastAt: now - DAY, now }), false);    // all before the last copy
  assert.equal(E.backupDue({ completed: days(6, 1), lastAt: null, snoozedUntil: now + DAY, now }), false); // « Not now »
  assert.equal(E.backupDue({ completed: days(6, 1), lastAt: null, snoozedUntil: now - 1, now }), true);    // snooze over
});
test('one language setting: old interface/explanation pairs merge, Vietnamese if either was', () => {
  assert.deepEqual(E.unifyLanguage({ ui: 'en', expl: 'vi', minutes: 45 }), { ui: 'vi', expl: 'vi', minutes: 45 });
  assert.deepEqual(E.unifyLanguage({ ui: 'vi', expl: 'en' }), { ui: 'vi', expl: 'vi' });
  assert.deepEqual(E.unifyLanguage({ ui: 'en', expl: 'en' }), { ui: 'en', expl: 'en' });
  assert.deepEqual(E.unifyLanguage({ ui: 'en' }), { ui: 'en', expl: 'en' });
  assert.equal(E.unifyLanguage(null), null);
});

// ---------- Motivation without pressure (2026-12-04) ----------
test('study days come from real activity only', () => {
  const t = Date.UTC(2026, 11, 3, 10);
  const st = { progress: { d1: { done: { a: t } } }, log: { '2026-12-01': 6 * 60000, '2026-12-02': 4 * 60000 },
    events: Array.from({ length: 10 }, () => ({ type: 'review', at: Date.UTC(2026, 11, 4, 9) })).concat([{ type: 'review', at: Date.UTC(2026, 11, 5, 9) }]) };
  const d = E.studyDays(st, 'UTC');
  assert.deepEqual([...d].sort(), ['2026-12-01', '2026-12-03', '2026-12-04']);
  // Time zone: 23:30 UTC on 3 Dec is 4 Dec in Hanoi.
  assert.ok(E.studyDays({ progress: { d: { done: { a: Date.UTC(2026, 11, 3, 23, 30) } } } }, 'Asia/Ho_Chi_Minh').has('2026-12-04'));
});
test('weekly goal: Monday–Sunday, default from study days, never negative', () => {
  assert.deepEqual(E.weekKeysOf('2026-12-03'), ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06']);
  assert.equal(E.weekKeysOf('2026-12-06')[0], '2026-11-30');
  assert.equal(E.weekGoalOf({ days: [1, 2, 3] }), 3);
  assert.equal(E.weekGoalOf({ days: [1, 2, 3], weekGoal: 6 }), 6);
  assert.equal(E.weekGoalOf({ weekGoal: 12 }), 7);
  assert.equal(E.weekGoalOf(null), 5);
  const days = new Set(['2026-11-30', '2026-12-02', '2026-11-29']);
  const w = E.weekStatus(days, 2, '2026-12-03');
  assert.equal(w.done, 2); assert.ok(w.met); assert.equal(w.today, 3); assert.deepEqual(w.studied, [true, false, true, false, false, false, false]);
  assert.ok(!E.weekStatus(days, 3, '2026-12-03').met);
});
test('month grid crosses months and weeks at goal are counted, not chained', () => {
  const g = E.monthGrid(new Set(['2026-12-01']), 2026, 12);
  assert.equal(g[0][0].key, '2026-11-30'); assert.ok(!g[0][0].inMonth); assert.ok(g[0][1].studied && g[0][1].inMonth);
  assert.equal(g[g.length - 1].find(c => c.key === '2026-12-31').day, 31);
  const days = new Set(['2026-11-02', '2026-11-03', '2026-11-16', '2026-11-17', '2026-11-18', '2026-11-25']);
  assert.equal(E.weeksAtGoal(days, 2), 2); // weeks of 2 and 16 Nov; the empty week between breaks nothing
  assert.equal(E.weeksAtGoal(days, 3), 1);
});
test('daily quests follow the plan and never invent work', () => {
  const k = '2026-12-03', at = Date.UTC(2026, 11, 3, 9);
  const plan = { tasks: [{ key: 'review', kind: 'review', done: true }, { key: 'lesson:a', kind: 'lesson', done: true }, { key: 'lesson:b', kind: 'lesson', deferred: true }] };
  let q = E.dailyQuests(plan, { mistakes: {}, events: Array.from({ length: 10 }, () => ({ type: 'review', at })) }, k, 'UTC');
  assert.deepEqual(q.list.map(x => [x.id, x.done]), [['lesson', true], ['words', true], ['review10', true]]); assert.ok(q.all);
  q = E.dailyQuests({ tasks: [{ key: 'lesson:a', kind: 'lesson' }] }, { mistakes: { m: { resolved: null } }, events: [] }, k, 'UTC');
  assert.deepEqual(q.list.map(x => [x.id, x.done]), [['lesson', false], ['words', true], ['fix', false]]);
  assert.ok(q.list[1].nothingDue); assert.ok(!q.all);
  q = E.dailyQuests({ tasks: [] }, { mistakes: { m: { resolved: at } }, events: [] }, k, 'UTC');
  assert.equal(q.list[2].id, 'fix'); assert.ok(q.list[2].done);
});
test('stamps are earned from recorded work and parts need every day', () => {
  const st = { progress: { d1: { done: { a: 1 } } }, completedDays: { d1: 1, d2: 1 }, cards: Object.fromEntries(Array.from({ length: 50 }, (_, i) => ['c' + i, {}])),
    mistakes: {}, assessments: [{ passed: false }], mocks: [], writing: [{}], speaking: [] };
  const ids = E.earnedStamps(st, { total: 312, parts: { w1: ['d1', 'd2'], a1: ['d1', 'd2', 'd3'] }, studyDays: 7, weeksAtGoal: 1 });
  assert.deepEqual(ids, ['first-step', 'first-session', 'week-1', 'words-50', 'first-writing', 'days-7', 'goal-1']);
  assert.deepEqual(E.earnedStamps({}, {}), []);
  assert.equal(new Set(E.STAMPS.map(s => s.id)).size, E.STAMPS.length);
});
test('rewards survive export and import', () => {
  const st = { schema: 1, prefs: { ui: 'en', minutes: 60 }, rewards: { stamps: { 'first-step': 5 }, seen: {}, baseline: true } };
  const back = E.readProgressFile(JSON.parse(JSON.stringify(E.exportState(st, Date.UTC(2026, 11, 4)))));
  assert.ok(back.ok, JSON.stringify(back)); assert.deepEqual(back.state.rewards, st.rewards);
  assert.ok(!E.readProgressFile(JSON.parse(JSON.stringify(E.exportState(Object.assign({}, st, { rewards: [] }), 0)))).ok);
});
test('daily lesson step also counts activities finished outside the plan', () => {
  const plan = { tasks: [{ key: 'lesson:a', kind: 'lesson', dayId: 'd1', actId: 'a' }] };
  const q = E.dailyQuests(plan, { progress: { d1: { done: { a: Date.UTC(2026, 11, 3, 9) } } }, mistakes: {}, events: [] }, '2026-12-03', 'UTC');
  assert.ok(q.list[0].done);
});

// ---------- « Le Carnet de France » (2026-12-04) ----------
test('cultural stamps come only from completed mapped days, once', () => {
  const defs = [{ id: 'c-a', days: ['d1', 'd2'] }, { id: 'c-b', days: ['d3'] }, { id: 'c-x' }, null];
  assert.deepEqual(E.earnedCulture({ completedDays: { d2: 5 } }, defs), ['c-a']);
  assert.deepEqual(E.earnedCulture({ completedDays: { d9: 5 } }, defs), []);
  assert.deepEqual(E.earnedCulture({}, defs), []);
  assert.deepEqual(E.earnedCulture({ completedDays: { d1: 1, d2: 2, d3: 3 } }, defs), ['c-a', 'c-b']);
});
test('stamp artwork is safe and complete; cultural catalogue maps to real days', () => {
  global.window = global.window || {};
  require('../src/stamp-art.js');
  const art = window.LINGUA_STAMP_ART;
  const core = ['master', 'first-steps', 'sessions', 'course', 'words', 'corrections', 'tests', 'writing', 'speaking', 'regular-study', 'locked'];
  core.forEach(k => assert.ok(art[k], 'missing core art ' + k));
  for (const [k, a] of Object.entries(art)) {
    assert.ok(!/<script|\son\w+\s*=|href|<image|<foreignObject|filter|gradient|url\(/i.test(a.sym), 'unsafe markup in ' + k);
    assert.equal((a.sym.match(/<g\b/g) || []).length, (a.sym.match(/<\/g>/g) || []).length, 'unbalanced groups in ' + k);
  }
  assert.ok(art.course.sym.includes('{{LABEL}}'), 'course ribbon label is a parameter');
  const cat = require('../content/fr/source/_stamps.js');
  const manifest = require('../content/fr/curriculum.json');
  const days = new Set(manifest.weeks.flatMap(w => w.days.map(d => d.id)));
  const ids = new Set();
  cat.stamps.forEach(s => {
    assert.ok(!ids.has(s.id), 'duplicate ' + s.id); ids.add(s.id);
    assert.ok(art[s.art], s.id + ' art');
    if (s.status === 'enabled') {
      assert.ok(s.days.length && s.days.every(d => days.has(d)), s.id + ' days');
      ['fr', 'en', 'vi'].forEach(l => assert.ok(s.note[l] && s.title[l], s.id + ' ' + l));
      assert.equal(s.reviewStatus, 'published-unreviewed-ai');
    } else assert.equal(s.days.length, 0, s.id + ' draft must not be earnable');
  });
});

// ---------- Path to B2 (2026-12-14) ----------
const PW = [];
[['a1', 1, 4], ['a2', 5, 8]].forEach(([lv, a, b]) => { for (let w = a; w <= b; w++) PW.push({ week: w, level: lv, tag: w === b ? 'milestone' : null }); });
const PD = PW.flatMap(w => [1, 2].map(d => ({ id: `w${w.week}d${d}`, week: w.week })));
const PG = PD.map(d => ({ dayId: d.id, actId: d.id + '-g', week: d.week }));
const PV = { a: 1, b: 2, c: 5, d: 8 };
const pathIn = x => Object.assign({ weeks: PW, days: PD, grammarActs: PG, vocabWeek: PV, progress: {}, completedDays: {}, cards: {}, assessSummary: {}, startWeek: 1, weekGoal: 4, now: NOW }, x);

test('path: a fresh learner has all of A1 ahead, estimated at the planned pace', () => {
  const r = E.levelPath(pathIn());
  assert.deepEqual(r.stages.map(s => [s.level, s.fromWeek, s.toWeek, s.milestoneWeek]), [['a1', 1, 4, 4], ['a2', 5, 8, 8]]);
  assert.equal(r.current.level, 'a1');
  assert.deepEqual(r.current.sessions, { done: 0, total: 8 });
  assert.deepEqual(r.current.words, { met: 0, remembered: 0, total: 2 });
  assert.equal(r.pace.basis, 'plan'); assert.equal(r.pace.perWeek, 4);
  assert.equal(r.forecast.next.weeks, 2); assert.equal(r.forecast.b2.sessionsLeft, 16); assert.equal(r.forecast.b2.weeks, 4);
  assert.equal(r.forecast.next.date, NOW + 14 * E.DAY);
});
test('path: a later start skips earlier stages and does not count them as work left', () => {
  const r = E.levelPath(pathIn({ startWeek: 5 }));
  assert.ok(r.stages[0].skipped); assert.equal(r.stages[0].sessions.total, 0);
  assert.equal(r.current.level, 'a2'); assert.equal(r.forecast.b2.sessionsLeft, 8);
});
test('path: a stage is complete only when its milestone test is passed too', () => {
  const cd = {}; PD.filter(d => d.week <= 4).forEach(d => { cd[d.id] = NOW - 40 * E.DAY; });
  let r = E.levelPath(pathIn({ completedDays: cd }));
  assert.equal(r.current.level, 'a1'); assert.ok(!r.stages[0].complete); assert.equal(r.current.eta.sessionsLeft, 0);
  r = E.levelPath(pathIn({ completedDays: cd, assessSummary: { 4: { passed: true } } }));
  assert.ok(r.stages[0].complete); assert.equal(r.current.level, 'a2');
});
test('path: recent pace needs 14 days of history and 3 sessions in the last 4 weeks', () => {
  const cd = { w1d1: NOW - 10 * E.DAY, w1d2: NOW - 5 * E.DAY, w2d1: NOW - E.DAY };
  assert.equal(E.levelPath(pathIn({ completedDays: cd })).pace.basis, 'plan');
  cd.w2d2 = NOW - 20 * E.DAY; // first session 20 days ago, 4 sessions in that time
  const r = E.levelPath(pathIn({ completedDays: cd }));
  assert.equal(r.pace.basis, 'recent'); assert.equal(r.pace.perWeek, 1.4);
  const old = { w1d1: NOW - 60 * E.DAY, w1d2: NOW - 50 * E.DAY, w2d1: NOW - 3 * E.DAY };
  const o = E.levelPath(pathIn({ completedDays: old }));
  assert.equal(o.pace.basis, 'plan'); assert.equal(o.pace.recentCount, 1);
});
test('path: words met and remembered, grammar done', () => {
  const good = E.fsrsReview(null, 3, NOW - 30 * E.DAY);
  const strong = Object.assign({}, good, { s: 12 });
  const lapsed = Object.assign({}, strong, { history: strong.history.concat([{ rating: 1 }]) });
  const r = E.levelPath(pathIn({ cards: { a: good, b: strong, c: lapsed, zz: strong }, progress: { w1d1: { done: { 'w1d1-g': 1 } } } }));
  assert.deepEqual(r.stages[0].words, { met: 2, remembered: 1, total: 2 });
  assert.deepEqual(r.stages[1].words, { met: 1, remembered: 0, total: 2 });
  assert.deepEqual(r.stages[0].grammar, { done: 1, total: 8 });
});
test('path: the what-if line only when it brings B2 at least 2 weeks sooner; finished course', () => {
  assert.equal(E.levelPath(pathIn({ weekGoal: 1 })).forecast.whatIf.perWeek, 3);
  assert.ok(E.levelPath(pathIn({ weekGoal: 1 })).forecast.whatIf.weeksSooner >= 2);
  assert.equal(E.levelPath(pathIn({ weekGoal: 7 })).forecast.whatIf, null);
  const cd = {}; PD.forEach(d => { cd[d.id] = NOW - E.DAY; });
  const r = E.levelPath(pathIn({ completedDays: cd, assessSummary: { 4: { passed: true }, 8: { passed: true } } }));
  assert.equal(r.current, null); assert.equal(r.forecast.b2, null); assert.equal(r.forecast.whatIf, null);
});
