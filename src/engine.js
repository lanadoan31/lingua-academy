/* Lingua Academy learning engine — pure, deterministic functions (no DOM). */
(function (root) {
  'use strict';

  // ---------- French answer normalisation ----------
  // Harmless differences (case, whitespace, typographic apostrophes, sentence punctuation) are ignored.
  // Meaningful ones (accents, letters, hyphens, apostrophe presence) are kept.
  function normalize(s) {
    return String(s == null ? '' : s)
      .normalize('NFC')
      .replace(/[\u2019\u2018\u02BC`\u00B4]/g, "'")
      .replace(/[\u00A0\u202F\u2007\u2009\u200A\u200B\t\r\n]/g, ' ')
      .replace(/[.,!?;:\u00AB\u00BB"\u201C\u201D\u2026—–]/g, ' ')
      .replace(/\s*'\s*/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }
  function stripAccents(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC'); }

  /** Returns 'correct' | 'accent' (right letters, wrong/missing accents) | 'incorrect' | 'empty'. */
  function gradeText(given, accepted) {
    const g = normalize(given);
    if (!g) return 'empty';
    const acc = accepted.map(normalize);
    if (acc.indexOf(g) !== -1) return 'correct';
    const ga = stripAccents(g);
    if (acc.some(a => stripAccents(a) === ga)) return 'accent';
    return 'incorrect';
  }
  /** Order exercises: `alts` lists other word orders that are equally correct French (e.g. Tu t’appelles comment ?).
   *  Tiles keep their capital letter wherever they are placed, so tokens are compared without case. */
  function gradeOrder(given, answer, alts) {
    const lc = t => String(t).toLowerCase();
    const same = a => given.length === a.length && given.every((t, i) => lc(t) === lc(a[i]));
    return same(answer) || (alts || []).some(same) ? 'correct' : 'incorrect';
  }

  // ---------- FSRS-4.5 (default parameters) ----------
  // In-app implementation of the published FSRS-4.5 formulas. The production build should use ts-fsrs.
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9, DAY = 864e5, RELEARN_MS = 5 * 60e3;
  const clampD = d => Math.min(10, Math.max(1, d));
  const initDifficulty = g => clampD(W[4] - (g - 3) * W[5]);
  const retrievability = (elapsedDays, s) => Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
  const intervalDays = s => Math.max(1, Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1)));

  /** rating: 1 Again, 2 Hard, 3 Good, 4 Easy. Returns a new card (input untouched). */
  function fsrsReview(card, rating, now) {
    const c = Object.assign({ reps: 0, lapses: 0, history: [] }, card);
    c.history = (card && card.history ? card.history.slice(-30) : []);
    if (!c.reps) {
      c.d = initDifficulty(rating);
      c.s = W[rating - 1];
    } else {
      const elapsed = Math.max(0, (now - c.last) / DAY);
      const r = retrievability(elapsed, c.s);
      c.d = clampD(W[7] * initDifficulty(4) + (1 - W[7]) * (c.d - W[6] * (rating - 3)));
      if (rating === 1) {
        c.s = Math.min(c.s, W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
        c.lapses += 1;
      } else {
        const hard = rating === 2 ? W[15] : 1, easy = rating === 4 ? W[16] : 1;
        c.s = c.s * (Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
      }
    }
    c.reps += 1;
    c.last = now;
    c.due = rating === 1 ? now + RELEARN_MS : now + intervalDays(c.s) * DAY;
    c.history.push({ at: now, rating: rating, s: +c.s.toFixed(3), d: +c.d.toFixed(3) });
    return c;
  }
  function previewIntervals(card, now) {
    return [1, 2, 3, 4].map(g => { const n = fsrsReview(card, g, now); return n.due - now; });
  }
  function cardState(card, now) {
    if (!card || !card.reps) return 'new';
    if (card.s >= 21 && card.reps >= 3 && card.lapses <= 2) return 'mastered';
    if (card.due <= now) return 'due';
    return card.s < 7 ? 'learning' : 'review';
  }
  function retention(card, now) { return card && card.reps ? retrievability(Math.max(0, (now - card.last) / DAY), card.s) : null; }

  // ---------- Time zones ----------
  function localDateKey(ms, tz) {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz || undefined, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms)); }
    catch (e) { return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms)); }
  }

  // ---------- Curriculum position ----------
  const LEVEL_START_WEEK = { 'pre-a1': 1, a1: 13, a2: 25, b1: 41, b2: 49 };
  function orderedDays(manifest, startWeek) {
    const out = [];
    manifest.weeks.forEach(w => { if (w.week >= startWeek) w.days.forEach(d => out.push({ week: w.week, day: d.day, id: d.id })); });
    return out;
  }
  function dayComplete(dayContent, progress) {
    const p = progress[dayContent.id];
    return !!(p && dayContent.activities.every(a => p.done && p.done[a.id]));
  }
  /** First curriculum day (from the learner's start) that is not complete. Never skips an unavailable day. */
  function currentPosition(manifest, contentDays, progress, startWeek) {
    const list = orderedDays(manifest, startWeek);
    for (const d of list) {
      const c = contentDays[d.id];
      if (!c) return { id: d.id, week: d.week, day: d.day, available: false };
      if (!dayComplete(c, progress)) return { id: d.id, week: d.week, day: d.day, available: true };
    }
    return null;
  }

  // ---------- Daily planner ----------
  /**
   * Deterministic plan for one local date.
   * input: { budget, manifest, contentDays, progress, startWeek, dueCount, openMistakes, date }
   */
  function buildPlan(input) {
    const budget = input.budget === 45 ? 45 : 60;
    const tasks = [];
    let used = 0;
    if (input.dueCount > 0) {
      const m = Math.min(budget === 60 ? 10 : 8, Math.max(2, Math.ceil(input.dueCount * 0.5)));
      tasks.push({ key: 'review', kind: 'review', minutes: m, required: true });
      used += m;
    }
    const pos = currentPosition(input.manifest, input.contentDays, input.progress, input.startWeek);
    if (pos && pos.available) {
      const day = input.contentDays[pos.id];
      const done = (input.progress[pos.id] && input.progress[pos.id].done) || {};
      for (const a of day.activities) {
        if (done[a.id]) continue;
        const m = a.minutes[budget];
        const fits = used + m <= budget;
        tasks.push({ key: 'lesson:' + a.id, kind: 'lesson', dayId: day.id, actId: a.id, minutes: m, required: fits, deferred: !fits });
        if (fits) used += m;
      }
    } else {
      tasks.push({ key: 'unavailable', kind: 'unavailable', position: pos, minutes: 0, required: false });
    }
    if (input.openMistakes > 0) {
      const m = Math.min(5, Math.max(2, input.openMistakes));
      const fits = used + m <= budget;
      tasks.push({ key: 'mistakes', kind: 'mistakes', minutes: m, required: false, optional: true, deferred: !fits });
    }
    return { date: input.date, budget, tasks, requiredMinutes: used, position: pos };
  }
  /** Keep completed tasks from an older plan for the same date when replanning. */
  function mergePlan(oldPlan, newPlan) {
    if (!oldPlan || oldPlan.date !== newPlan.date) return newPlan;
    const done = {};
    oldPlan.tasks.forEach(t => { if (t.done) done[t.key] = t; });
    const keys = new Set(newPlan.tasks.map(t => t.key));
    const kept = Object.values(done).filter(t => !keys.has(t.key));
    const tasks = kept.concat(newPlan.tasks.map(t => done[t.key] ? Object.assign({}, t, { done: true }) : t));
    return Object.assign({}, newPlan, { tasks });
  }

  // ---------- Competency evidence ----------
  const THRESHOLDS = { coverage: 0.9, mastery: 0.8, minSkill: 0.75, minItems: 20, minSessions: 3 };
  function competencySummary(stat) {
    if (!stat || !stat.a) return { pct: null, status: 'none' };
    const pct = stat.c / stat.a;
    const enough = stat.a >= THRESHOLDS.minItems && (stat.sessions || []).length >= THRESHOLDS.minSessions;
    return { pct, status: enough ? (pct >= THRESHOLDS.mastery ? 'mastered' : 'developing') : 'provisional' };
  }

  // ---------- Scored assessments (checkpoint and milestone weeks) ----------
  // The scored test of a checkpoint or milestone week is its day-6 session. Only items the app can grade count
  // (multiple choice, written answers, sentence order); each item counts once, on its first answer in the test.
  // Writing and speaking stay self-assessed. The pass marks are internal targets, not official requirements.
  const ASSESS_PASS = { overall: 0.75, perSkill: 0.6, minSkillItems: 3, coverage: 0.9 };
  const GRADED = ['mcq', 'text', 'order'];
  function assessmentWeeks(manifest) {
    return manifest.weeks.filter(w => w.tag === 'checkpoint' || w.tag === 'milestone')
      .map(w => ({ week: w.week, tag: w.tag, dayId: w.days[w.days.length - 1].id, prepDays: w.days.slice(0, -1).map(d => d.id) }));
  }
  function gradedItems(day) {
    const out = [];
    (day && day.activities || []).forEach(a => (a.steps || []).forEach(s => {
      if (s.kind === 'ex' && s.ex && GRADED.indexOf(s.ex.type) !== -1) out.push({ id: s.id, competency: s.ex.competency, topic: s.ex.topic });
    }));
    return out;
  }
  /** items: [{id, competency, topic}]; answers: { [stepId]: true | false } (first answers given in the test). */
  function scoreAssessment(items, answers) {
    const skills = {}, weak = {}; let c = 0, a = 0;
    items.forEach(it => {
      if (!(it.id in answers)) return;
      const ok = !!answers[it.id]; a++; if (ok) c++;
      const sk = skills[it.competency] || (skills[it.competency] = { c: 0, a: 0 });
      sk.a++; if (ok) sk.c++;
      if (!ok) weak[it.topic] = (weak[it.topic] || 0) + 1;
    });
    const pct = a ? c / a : 0, coverage = items.length ? a / items.length : 0;
    Object.values(skills).forEach(sk => { sk.pct = sk.c / sk.a; });
    const skillsOk = Object.values(skills).every(sk => sk.a < ASSESS_PASS.minSkillItems || sk.pct >= ASSESS_PASS.perSkill);
    const complete = coverage >= ASSESS_PASS.coverage;
    return { c, a, total: items.length, pct, coverage, skills, complete,
      passed: complete && pct >= ASSESS_PASS.overall && skillsOk,
      weak: Object.entries(weak).sort((x, y) => y[1] - x[1]).map(([topic, n]) => ({ topic, n })) };
  }
  /** Latest and best result per assessment week, from the saved results list. */
  function assessmentSummary(results) {
    const by = {};
    (results || []).forEach(r => {
      const o = by[r.week] || (by[r.week] = { tries: 0, latest: null, best: null, passed: false });
      o.tries++;
      if (!o.latest || r.at > o.latest.at) o.latest = r;
      if (!o.best || r.pct > o.best.pct) o.best = r;
      if (r.passed) o.passed = true;
    });
    return by;
  }

  // ---------- DELF B2 readiness (internal targets, not official requirements) ----------
  // ---------- One language setting (owner decision, 2026-12-03) ----------
  /** Interface and explanations used to be two settings; now one language drives everything. Saved preferences with
   *  two different values become Vietnamese if either was Vietnamese (the course is for English or Vietnamese speakers),
   *  otherwise English. `expl` is kept equal to `ui` so older code and progress files stay readable. */
  function unifyLanguage(prefs) {
    if (!prefs || typeof prefs !== 'object') return prefs;
    const lang = prefs.ui === 'vi' || prefs.expl === 'vi' ? 'vi' : 'en';
    return Object.assign({}, prefs, { ui: lang, expl: lang });
  }

  // ---------- Backup reminder (no account: progress lives on the device) ----------
  /** True when a copy of the progress file is worth suggesting: 6 sessions completed since the last copy, or the
   *  oldest of those is a week old. Never while snoozed. o: { completed:[ms], lastAt, snoozedUntil, now }. */
  function backupDue(o) {
    if (o.snoozedUntil && o.now < o.snoozedUntil) return false;
    const since = (o.completed || []).filter(t => typeof t === 'number' && t > (o.lastAt || 0));
    if (!since.length) return false;
    return since.length >= 6 || o.now - Math.min.apply(null, since) >= 7 * DAY;
  }

  // ---------- Reading Library: text of the day ----------
  /** The same text all day, a different one most days: candidates [{actId, week}] (sorted by the caller), date 'YYYY-MM-DD'. */
  function textOfDay(candidates, dateKey) {
    if (!candidates.length) return null;
    let h = 0; for (const ch of String(dateKey)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return candidates[h % candidates.length];
  }

  // ---------- Calendar file (.ics) for study reminders ----------
  // RFC 5545. One weekly event on the study days at the chosen time, lasting the daily budget, with an alarm
  // 10 minutes before; times are "floating" (local time of the device), so 19:00 stays 19:00 across summer time.
  // An exam date, if set, is an all-day event. No server is involved: the learner opens the file in a calendar.
  const ICS_DAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const icsText = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  function icsFold(line) { // lines over 75 octets continue on the next line after a space
    const out = []; let cur = '', bytes = 0;
    for (const ch of line) {
      const n = unescape(encodeURIComponent(ch)).length;
      if (bytes + n > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
      cur += ch; bytes += n;
    }
    out.push(cur);
    return out.join('\r\n ');
  }
  /** o: { days:[0-6], time:'HH:MM', minutes, startDate:'YYYY-MM-DD', examDate?, summary, description, alarm, examSummary?, now(ms) } */
  function icsCalendar(o) {
    const days = (o.days || []).filter(d => d >= 0 && d <= 6).sort();
    if (!days.length || !/^\d{2}:\d{2}$/.test(o.time || '')) return null;
    const ymd = s => s.replace(/-/g, '');
    const d0 = new Date(o.startDate + 'T00:00:00Z');
    while (days.indexOf(d0.getUTCDay()) === -1) d0.setUTCDate(d0.getUTCDate() + 1);
    const first = d0.toISOString().slice(0, 10);
    const stamp = new Date(o.now).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lingua Academy//French Edition//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:study-schedule@lingua-academy-fr', 'DTSTAMP:' + stamp,
      'DTSTART:' + ymd(first) + 'T' + o.time.replace(':', '') + '00', 'DURATION:PT' + (+o.minutes || 45) + 'M',
      'RRULE:FREQ=WEEKLY;BYDAY=' + days.map(d => ICS_DAY[d]).join(','),
      'SUMMARY:' + icsText(o.summary), 'DESCRIPTION:' + icsText(o.description),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT10M', 'DESCRIPTION:' + icsText(o.alarm), 'END:VALARM', 'END:VEVENT'];
    if (o.examDate && /^\d{4}-\d{2}-\d{2}$/.test(o.examDate)) {
      const next = new Date(o.examDate + 'T00:00:00Z'); next.setUTCDate(next.getUTCDate() + 1);
      lines.push('BEGIN:VEVENT', 'UID:exam-date@lingua-academy-fr', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ymd(o.examDate),
        'DTEND;VALUE=DATE:' + ymd(next.toISOString().slice(0, 10)), 'SUMMARY:' + icsText(o.examSummary || 'DELF'), 'TRANSP:TRANSPARENT', 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(icsFold).join('\r\n') + '\r\n';
  }

  // ---------- Personal extension (review) weeks ----------
  // Built from a scored test that missed its target. Never part of the core roadmap or the daily plan.
  const MILESTONE_SCOPE = { 12: 1, 24: 13, 40: 25, 48: 41 };
  /** Weeks a scored test covers: a checkpoint its four weeks, a milestone its whole level. */
  function assessmentScope(week, tag) {
    const from = tag === 'milestone' && MILESTONE_SCOPE[week] ? MILESTONE_SCOPE[week] : Math.max(1, week - 3);
    return Array.from({ length: week - from + 1 }, (_, i) => from + i);
  }
  /**
   * Sessions for an extension week. items: graded steps of the covered weeks [{id, topic, comp, week}];
   * open: ids of open mistakes. One session per weak topic (most missed first), then per weak skill (under the
   * overall target); missed items first, then the most recent weeks. Sessions with fewer than 3 items are dropped.
   */
  function buildExtension(result, items, open, opts) {
    const o = Object.assign({ sessions: 6, perSession: 12, minItems: 3 }, opts || {});
    const isOpen = new Set(open || []);
    const focus = (result.weak || []).map(w => ({ topic: w.topic }))
      .concat(Object.entries(result.skills || {}).filter(([, v]) => v.a && v.pct < ASSESS_PASS.overall).sort((x, y) => x[1].pct - y[1].pct).map(([k]) => ({ comp: k })));
    const out = [], used = new Set();
    for (const f of focus) {
      if (out.length >= o.sessions) break;
      const pool = items.filter(it => !used.has(it.id) && (f.topic ? it.topic === f.topic : it.comp === f.comp))
        .sort((a, b) => (isOpen.has(b.id) - isOpen.has(a.id)) || (b.week - a.week) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
        .slice(0, o.perSession);
      if (pool.length < o.minItems) continue;
      pool.forEach(it => used.add(it.id));
      out.push({ focus: f, ids: pool.map(it => it.id), done: null });
    }
    return out;
  }

  // ---------- Placement test ----------
  /** One level's result: first answers to its items. A level counts as passed with passMark correct. */
  function placementBand(band, passMark, answers) {
    const ids = band.items.map(i => i.step.id);
    const a = ids.filter(id => id in answers).length, c = ids.filter(id => answers[id] === true).length;
    return { level: band.level, c, a, total: ids.length, passed: c >= passMark };
  }
  /** Levels are taken in order and the test stops at the first one not passed. The suggested starting level is the
   *  last level passed ('pre-a1' if none): in LEVEL_START_WEEK terms, "I have completed this level". */
  function placementResult(placement, answers) {
    const bands = [];
    for (const b of placement.bands) {
      const r = placementBand(b, placement.passMark, answers);
      if (!r.a) break;
      bands.push(r);
      if (!r.passed) break;
    }
    const passed = bands.filter(b => b.passed);
    return { bands, level: passed.length ? passed[passed.length - 1].level : 'pre-a1' };
  }

  // ---------- DELF B2 practice mock exams ----------
  // Built from DELF-format activities of Weeks 51 and 52. Listening and reading are auto-graded
  // (first answers) and scaled to /25; writing and speaking are self-scored by the learner on the
  // criteria of FEI's Manuel du candidat (docs/DELF_B2_FACTS.md). Practice estimates, never DELF scores.
  const MOCKS = [
    { id: 'mock1', week: 51, parts: { listening: 'w51d02-listen', reading: 'w51d03-read', writing: 'w51d04-produce', speaking: 'w51d05-speak' } },
    { id: 'mock2', week: 52, parts: { listening: 'w52d02-listen', reading: 'w52d03-read', writing: 'w52d04-produce', speaking: 'w52d05-speak' } },
  ];
  const MOCK_CRITERIA = {
    writing: ['task', 'coherence', 'socioling', 'lexis', 'morphosyntax'],
    speaking: ['monologue', 'debate', 'lexis', 'morphosyntax', 'phonology'],
  };
  const DELF_RULE = { pass: 50, eliminatory: 5 }; // FEI B2 page: 50/100 overall, under 5/25 in a test is eliminatory
  const half = x => Math.round(x * 2) / 2;
  /** Graded part score: first answers to auto-graded items of one activity → /25, rounded to 0.5. */
  function mockPart(itemIds, answers) {
    const a = itemIds.filter(id => id in answers).length, c = itemIds.filter(id => answers[id] === true).length;
    return { c, a, total: itemIds.length, score: itemIds.length ? half(25 * c / itemIds.length) : 0 };
  }
  /** Self-score: five criteria /5 each (0.5 steps) → /25, or null if any is missing or out of range. */
  function mockSelf(skill, values) {
    const keys = MOCK_CRITERIA[skill]; if (!keys || !values) return null;
    const v = keys.map(k => Number(values[k]));
    if (v.some(x => !isFinite(x) || x < 0 || x > 5 || half(x) !== x)) return null;
    return v.reduce((s, x) => s + x, 0);
  }
  /** Totals for a mock record { listening:{score}, reading:{score}, writing:{score}|null, speaking:{score}|null }. */
  function mockTotals(rec) {
    const parts = ['listening', 'reading', 'writing', 'speaking'];
    const sc = {}; parts.forEach(k => { sc[k] = rec[k] && typeof rec[k].score === 'number' ? rec[k].score : null; });
    const complete = parts.every(k => sc[k] !== null);
    const total = complete ? parts.reduce((s, k) => s + sc[k], 0) : null;
    return Object.assign(sc, { complete, total,
      ruleMet: complete && total >= DELF_RULE.pass && parts.every(k => sc[k] >= DELF_RULE.eliminatory),
      target: complete && total >= DELF_TARGET.total && parts.every(k => sc[k] >= DELF_TARGET.perSkill) });
  }

  const DELF_TARGET = { total: 70, perSkill: 15, mocksNeeded: 2, independentWithinDays: 120 };
  function delfReadiness(o) {
    const order = ['pre-a1', 'a1', 'a2', 'b1', 'b2'];
    const lv = order.indexOf(o.level);
    if (lv <= 1) return 1;
    if (lv <= 3) return 2;
    if (!o.b2MilestonePassed) return 3;
    const mocks = o.mocks || [];
    const good = mocks.filter(m => m.total >= DELF_TARGET.total && ['listening', 'reading', 'writing', 'speaking'].every(k => m[k] >= DELF_TARGET.perSkill));
    if (good.length < DELF_TARGET.mocksNeeded) return mocks.length > good.length ? 4 : 5;
    const recent = (o.external || []).filter(e => o.now - e.date <= DELF_TARGET.independentWithinDays * DAY);
    const hasW = recent.some(e => e.skill === 'writing'), hasS = recent.some(e => e.skill === 'speaking');
    return hasW && hasS ? 7 : 6;
  }

  // ---------- Progress files (export / import) ----------
  const PROGRESS_FORMAT = 'lingua-academy-fr-progress', STATE_SCHEMA = 1;
  const OBJECT_FIELDS = ['progress', 'cards', 'stats', 'mistakes', 'plans', 'log', 'completedDays', 'backup', 'rewards'];
  const LIST_FIELDS = ['writing', 'speaking', 'external', 'reports', 'events', 'assessments', 'mocks', 'placements', 'extensions'];
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  /** The whole saved state as a downloadable file. An unfinished lesson (active) is left out. */
  function exportState(state, nowMs) {
    const data = Object.assign({}, state); delete data.active;
    return { format: PROGRESS_FORMAT, schema: STATE_SCHEMA, exportedAt: new Date(nowMs).toISOString(), data };
  }
  /**
   * Checks a parsed progress file. Accepts the exported format, or a raw saved state copied from storage.
   * Returns { ok: true, state, summary } or { ok: false, error: 'invalid' | 'newer' }. Never trusts the file's shape.
   */
  function readProgressFile(obj) {
    const bad = { ok: false, error: 'invalid' };
    if (!isObj(obj)) return bad;
    let data = obj;
    if (obj.format !== undefined) { if (obj.format !== PROGRESS_FORMAT) return bad; data = obj.data; }
    if (typeof obj.schema !== 'number') return bad;
    if (obj.schema > STATE_SCHEMA) return { ok: false, error: 'newer' };
    if (!isObj(data) || !isObj(data.prefs) || [45, 60].indexOf(data.prefs.minutes) === -1) return bad;
    if (OBJECT_FIELDS.some(f => data[f] !== undefined && !isObj(data[f]))) return bad;
    if (LIST_FIELDS.some(f => data[f] !== undefined && !Array.isArray(data[f]))) return bad;
    const state = Object.assign({}, data, { schema: STATE_SCHEMA, active: null });
    const t = Date.parse(obj.exportedAt);
    return { ok: true, state, summary: {
      sessions: Object.keys(state.completedDays || {}).length,
      words: Object.values(state.cards || {}).filter(c => isObj(c) && (c.reps || c.data)).length,
      mistakes: Object.values(state.mistakes || {}).filter(m => isObj(m) && !m.resolved).length,
      exportedAt: isNaN(t) ? null : t } };
  }


  // ---------- Motivation without pressure (owner decision 2026-12-04) ----------
  // Everything is derived from recorded activity: no points, no currency, no streak to lose.
  // A study day: at least one completed lesson activity, or >= 5 min of active study, or >= 10 flashcard reviews.
  const STUDY_MIN_MS = 5 * 60000, STUDY_MIN_REVIEWS = 10;
  function studyDays(state, tz) {
    const days = new Set(), reviews = {};
    Object.values(state.progress || {}).forEach(p => Object.values((p && p.done) || {}).forEach(ts => { if (typeof ts === 'number') days.add(localDateKey(ts, tz)); }));
    Object.entries(state.log || {}).forEach(([k, ms]) => { if (ms >= STUDY_MIN_MS) days.add(k); });
    (state.events || []).forEach(e => { if (e && e.type === 'review') { const k = localDateKey(e.at, tz); reviews[k] = (reviews[k] || 0) + 1; } });
    Object.entries(reviews).forEach(([k, n]) => { if (n >= STUDY_MIN_REVIEWS) days.add(k); });
    return days;
  }
  // Date keys are YYYY-MM-DD; calendar arithmetic is done in UTC on the key itself, so time zones cannot shift it.
  const keyToUTC = k => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  const utcToKey = ms => new Date(ms).toISOString().slice(0, 10);
  /** Monday-to-Sunday keys of the week that contains dateKey. */
  function weekKeysOf(dateKey) {
    const ms = keyToUTC(dateKey), dow = (new Date(ms).getUTCDay() + 6) % 7;
    return Array.from({ length: 7 }, (_, i) => utcToKey(ms + (i - dow) * DAY));
  }
  const clampGoal = g => Math.min(7, Math.max(1, Math.round(+g) || 5));
  function weekGoalOf(prefs) { return clampGoal(prefs && prefs.weekGoal != null ? prefs.weekGoal : (prefs && Array.isArray(prefs.days) && prefs.days.length) || 5); }
  function weekStatus(days, goal, todayKey) {
    const keys = weekKeysOf(todayKey), g = clampGoal(goal);
    const studied = keys.map(k => days.has(k)), done = studied.filter(Boolean).length;
    return { keys, studied, done, goal: g, met: done >= g, today: keys.indexOf(todayKey) };
  }
  /** Month grid, Monday first: weeks of { key, day, inMonth, studied }. month is 1–12. */
  function monthGrid(days, year, month) {
    const first = Date.UTC(year, month - 1, 1), last = Date.UTC(year, month, 0);
    const start = first - ((new Date(first).getUTCDay() + 6) % 7) * DAY;
    const weeks = [];
    for (let ms = start; ms <= last; ms += 7 * DAY) weeks.push(Array.from({ length: 7 }, (_, i) => { const t = ms + i * DAY, k = utcToKey(t); return { key: k, day: new Date(t).getUTCDate(), inMonth: t >= first && t <= last, studied: days.has(k) }; }));
    return weeks;
  }
  /** Number of calendar weeks (Monday–Sunday) with at least `goal` study days. Counted, never chained. */
  function weeksAtGoal(days, goal) {
    const per = {}; days.forEach(k => { const w = weekKeysOf(k)[0]; per[w] = (per[w] || 0) + 1; });
    return Object.values(per).filter(n => n >= clampGoal(goal)).length;
  }
  /** Three small daily quests built from today's plan (so they never ask for more than the daily budget). */
  function dailyQuests(plan, state, todayKey, tz) {
    const tasks = (plan && plan.tasks) || [];
    const lessons = tasks.filter(x => x.kind === 'lesson' && !x.deferred);
    const actToday = Object.values(state.progress || {}).some(p => Object.values((p && p.done) || {}).some(ts => typeof ts === 'number' && localDateKey(ts, tz) === todayKey));
    // An activity finished from the Journey or Practice counts too, not only through « Start today's session ».
    const actDone = x => x.done || !!(state.progress && state.progress[x.dayId] && state.progress[x.dayId].done && state.progress[x.dayId].done[x.actId]);
    const lesson = { id: 'lesson', done: lessons.length ? lessons.every(actDone) : actToday };
    const rev = tasks.find(x => x.kind === 'review');
    const words = { id: 'words', done: rev ? !!rev.done : true, nothingDue: !rev };
    const ms = Object.values(state.mistakes || {});
    const fixedToday = ms.some(m => m && m.resolved && localDateKey(m.resolved, tz) === todayKey);
    const openNow = ms.some(m => m && !m.resolved);
    const reviewsToday = (state.events || []).filter(e => e && e.type === 'review' && localDateKey(e.at, tz) === todayKey).length;
    const third = openNow || fixedToday || tasks.some(x => x.kind === 'mistakes')
      ? { id: 'fix', done: fixedToday }
      : { id: 'review10', done: reviewsToday >= STUDY_MIN_REVIEWS, count: Math.min(reviewsToday, STUDY_MIN_REVIEWS) };
    const list = [lesson, words, third];
    return { list, all: list.every(q => q.done) };
  }
  /** Stamps reward work done (not competency). ctx: { parts: { key: [dayIds] }, total, studyDays, weeksAtGoal }. */
  const STAMPS = [
    ['first-step', 'start', (s) => Object.values(s.progress || {}).some(p => p && p.done && Object.keys(p.done).length)],
    ['first-session', 'start', (s, c) => c.sessions >= 1],
    ['sessions-10', 'journey', (s, c) => c.sessions >= 10],
    ['sessions-50', 'journey', (s, c) => c.sessions >= 50],
    ['sessions-100', 'journey', (s, c) => c.sessions >= 100],
    ['sessions-200', 'journey', (s, c) => c.sessions >= 200],
    ['sessions-all', 'journey', (s, c) => c.total > 0 && c.sessions >= c.total],
    ['week-1', 'levels', (s, c) => c.partDone('w1')],
    ['part-a1', 'levels', (s, c) => c.partDone('a1')],
    ['part-a2', 'levels', (s, c) => c.partDone('a2')],
    ['part-b1', 'levels', (s, c) => c.partDone('b1')],
    ['part-b2', 'levels', (s, c) => c.partDone('b2')],
    ['part-delf', 'levels', (s, c) => c.partDone('delf')],
    ['words-50', 'words', (s) => Object.keys(s.cards || {}).length >= 50],
    ['words-250', 'words', (s) => Object.keys(s.cards || {}).length >= 250],
    ['words-1000', 'words', (s) => Object.keys(s.cards || {}).length >= 1000],
    ['fixed-10', 'mistakes', (s) => Object.values(s.mistakes || {}).filter(m => m && m.resolved).length >= 10],
    ['fixed-100', 'mistakes', (s) => Object.values(s.mistakes || {}).filter(m => m && m.resolved).length >= 100],
    ['test-target', 'exam', (s) => (s.assessments || []).some(r => r && r.passed)],
    ['mock-done', 'exam', (s) => (s.mocks || []).length > 0],
    ['first-writing', 'skills', (s) => (s.writing || []).length > 0],
    ['first-speaking', 'skills', (s) => (s.speaking || []).length > 0],
    ['days-7', 'habit', (s, c) => c.studyDays >= 7],
    ['days-30', 'habit', (s, c) => c.studyDays >= 30],
    ['days-100', 'habit', (s, c) => c.studyDays >= 100],
    ['goal-1', 'habit', (s, c) => c.weeksAtGoal >= 1],
    ['goal-4', 'habit', (s, c) => c.weeksAtGoal >= 4],
    ['goal-12', 'habit', (s, c) => c.weeksAtGoal >= 12],
  ].map(([id, group, test]) => ({ id, group, test }));
  /** Cultural stamps (« Le Carnet de France »): ids whose mapped lesson days include at least one completed day.
   *  defs come from the content bundle (enabled stamps only). Completion of a real day is the only trigger. */
  function earnedCulture(state, defs) {
    const done = (state && state.completedDays) || {};
    return (defs || []).filter(d => d && Array.isArray(d.days) && d.days.some(id => done[id])).map(d => d.id);
  }
  function earnedStamps(state, ctx) {
    const done = state.completedDays || {};
    const c = Object.assign({ total: 0, studyDays: 0, weeksAtGoal: 0, parts: {} }, ctx);
    c.sessions = Object.keys(done).length;
    c.partDone = k => { const ids = c.parts[k] || []; return ids.length > 0 && ids.every(id => done[id]); };
    return STAMPS.filter(st => { try { return !!st.test(state, c); } catch (e) { return false; } }).map(st => st.id);
  }

  // ---------- Path to B2 (owner request 2026-12-14) ----------
  // Where the learner stands in the course's four stages (A1 W1–12, A2 W13–24, B1 W25–40, B2 W41–52), what is left in
  // each (sessions, new words, grammar topics, the milestone test) and estimated dates at the learner's pace. A stage is
  // complete only when its sessions are done AND its milestone test is passed; even then it is not a certified level.
  // Dates are estimates: the pace is the last 4 weeks of finished sessions when there is enough history, otherwise
  // the planned study days a week (one session per study day). Nothing here moves the curriculum position.
  const PATH = { rememberedDays: 7, paceWindowDays: 28, minHistoryDays: 14, minRecent: 3, whatIfMinWeeks: 2 };
  const remembered = c => !!c && c.reps > 0 && c.s >= PATH.rememberedDays && !(c.history && c.history.length && c.history[c.history.length - 1].rating === 1);
  /**
   * o: { weeks (manifest weeks: {week, level, tag}), days: [{id, week}], grammarActs: [{dayId, actId, week}], vocabWeek: {wordId: week},
   *      progress, completedDays, cards, assessSummary, startWeek, weekGoal, now }
   */
  function levelPath(o) {
    const now = o.now, start = o.startWeek || 1, done = o.completedDays || {}, cards = o.cards || {}, prog = o.progress || {};
    const sum = o.assessSummary || {};
    const order = [];
    (o.weeks || []).forEach(w => { let st = order.find(s => s.level === w.level); if (!st) order.push(st = { level: w.level, fromWeek: w.week, toWeek: w.week, milestoneWeek: null });
      st.fromWeek = Math.min(st.fromWeek, w.week); st.toWeek = Math.max(st.toWeek, w.week); if (w.tag === 'milestone') st.milestoneWeek = w.week; });
    const stages = order.map(st => {
      const from = Math.max(st.fromWeek, start), skipped = st.toWeek < start;
      const inR = wk => wk >= from && wk <= st.toWeek;
      const ds = (o.days || []).filter(d => inR(d.week));
      const gs = (o.grammarActs || []).filter(g => inR(g.week));
      const ws = Object.keys(o.vocabWeek || {}).filter(id => inR(o.vocabWeek[id]));
      const msNeeded = !skipped && st.milestoneWeek != null && st.milestoneWeek >= start;
      const msPassed = msNeeded ? !!(sum[st.milestoneWeek] || {}).passed : false;
      const sDone = ds.filter(d => done[d.id]).length;
      return Object.assign({}, st, { countedFrom: from, skipped,
        sessions: { done: skipped ? 0 : sDone, total: skipped ? 0 : ds.length },
        words: { met: skipped ? 0 : ws.filter(id => cards[id] && cards[id].reps > 0).length, remembered: skipped ? 0 : ws.filter(id => remembered(cards[id])).length, total: skipped ? 0 : ws.length },
        grammar: { done: skipped ? 0 : gs.filter(g => ((prog[g.dayId] || {}).done || {})[g.actId]).length, total: skipped ? 0 : gs.length },
        milestoneNeeded: msNeeded, milestonePassed: msPassed,
        complete: !skipped && sDone >= ds.length && (!msNeeded || msPassed) });
    });
    const current = stages.find(s => !s.skipped && !s.complete) || null;
    // Pace: sessions finished per week over the last 4 weeks (or since the first one, if sooner).
    const ts = Object.values(done).filter(x => typeof x === 'number' && x <= now);
    const first = ts.length ? Math.min.apply(null, ts) : null;
    const histDays = first == null ? 0 : (now - first) / DAY;
    const winDays = Math.min(PATH.paceWindowDays, Math.max(histDays, 1));
    const recentCount = ts.filter(x => now - x <= PATH.paceWindowDays * DAY).length;
    const goal = clampGoal(o.weekGoal);
    const recent = histDays >= PATH.minHistoryDays && recentCount >= PATH.minRecent;
    const perWeek = recent ? Math.round(recentCount / (winDays / 7) * 10) / 10 : goal;
    const pace = { perWeek, basis: recent ? 'recent' : 'plan', recentCount, planned: goal };
    const left = s => s.skipped ? 0 : s.sessions.total - s.sessions.done;
    const at = (n, pw) => { const weeks = n > 0 ? Math.ceil(n / pw) : 0; return { sessionsLeft: n, weeks, date: now + weeks * 7 * DAY }; };
    // Cumulative estimate for every stage still open (the end of each stage at the current pace).
    let acc = 0;
    stages.forEach(s => { if (s.skipped || s.complete) { s.eta = null; return; } acc += left(s); s.eta = at(acc, perWeek); });
    const total = stages.reduce((a, s) => a + left(s), 0);
    const forecast = { next: current ? current.eta : null, b2: total || current ? at(total, perWeek) : null };
    let whatIf = null;
    if (total > 0) {
      const alt = Math.min(7, Math.max(Math.round(perWeek) + 2, goal));
      if (alt > perWeek) {
        const a = at(total, alt), sooner = forecast.b2.weeks - a.weeks;
        if (sooner >= PATH.whatIfMinWeeks) whatIf = { perWeek: alt, date: a.date, weeksSooner: sooner };
      }
    }
    forecast.whatIf = whatIf;
    return { stages, current, pace, forecast };
  }

  const api = { normalize, stripAccents, gradeText, gradeOrder, fsrsReview, previewIntervals, cardState, retention, intervalDays,
    localDateKey, LEVEL_START_WEEK, currentPosition, dayComplete, buildPlan, mergePlan, THRESHOLDS, competencySummary, DELF_TARGET, delfReadiness, DAY,
    unifyLanguage, backupDue, textOfDay, icsCalendar, assessmentScope, buildExtension, placementBand, placementResult, GRADED, MOCKS, MOCK_CRITERIA, DELF_RULE, mockPart, mockSelf, mockTotals,
    ASSESS_PASS, assessmentWeeks, gradedItems, scoreAssessment, assessmentSummary,
    PROGRESS_FORMAT, exportState, readProgressFile,
    studyDays, weekKeysOf, weekGoalOf, weekStatus, monthGrid, weeksAtGoal, dailyQuests, STAMPS, earnedStamps, earnedCulture, PATH, levelPath };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LinguaEngine = api;
})(this);
