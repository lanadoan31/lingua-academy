// « Coin culture » for Weeks 1–34 (owner-approved 2026-12-01; TASKS.md). Additive only.
// Each day file calls require('./_culture')(day) just before module.exports. If culture/wNN.js
// has an entry for the day, this helper appends a short culture note and one or two questions
// to the day's consolidation activity, with new step IDs (wNNdNN-cc-…).
//
// Why inside the consolidation activity and not a new activity: a day is complete only when
// every activity is done (engine dayComplete). A new activity would make finished days
// incomplete again and send learners back in the curriculum. New steps inside an existing
// activity keep every learner's progress, flashcards and mistakes exactly as they are.
//
// Budget: the consolidation activity gains 2 minutes (45 and 60), taken from the day's longest
// activity, so the day still totals 45 / 60 minutes.
const fs = require('fs');
const path = require('path');
const { info } = require('./_lib');

const REVIEW = 'Coin culture (added 2026-12-02, additive, new step IDs): the culture note and its questions were checked by an independent second AI reader with web checks (facts, French, Vietnamese, answer keys); corrections applied before publishing. Not a qualified human review.';

const cache = {};
function weekData(week) {
  const key = String(week).padStart(2, '0');
  if (!(key in cache)) {
    const file = path.join(__dirname, 'culture', `w${key}.js`);
    cache[key] = fs.existsSync(file) ? require(file) : null;
  }
  return cache[key];
}

module.exports = function addCulture(day) {
  const data = weekData(day.week);
  const prefix = `w${String(day.week).padStart(2, '0')}d${String(day.day).padStart(2, '0')}`;
  const entry = data && data[prefix];
  if (!entry) return day;
  const cons = day.activities.find(a => a.type === 'consolidation') || day.activities[day.activities.length - 1];
  const steps = [info(`${prefix}-cc-i1`, entry.heading, entry.blocks)].concat(entry.questions(prefix));
  steps.forEach(s => { if (!s.id.startsWith(`${prefix}-cc-`)) throw new Error(`Coin culture step ${s.id} must start with ${prefix}-cc-`); });
  // Balance answer positions: put each new question's correct answer in the position
  // used least often by the day's other multiple-choice items (QA asks for <= 55 %).
  const counts = {};
  day.activities.forEach(a => a.steps.forEach(s => { if (s.kind === 'ex' && s.ex.type === 'mcq') counts[s.ex.answer] = (counts[s.ex.answer] || 0) + 1; }));
  steps.forEach(s => {
    if (s.kind !== 'ex' || s.ex.type !== 'mcq') return;
    const n = s.ex.options.length;
    let best = 0;
    for (let i = 1; i < n; i++) if ((counts[i] || 0) < (counts[best] || 0)) best = i;
    const from = s.ex.answer;
    if (best !== from) {
      const swap = arr => { const c = arr.slice(); [c[from], c[best]] = [c[best], c[from]]; return c; };
      s.ex.options = swap(s.ex.options);
      if (s.ex.optionsVi) s.ex.optionsVi = swap(s.ex.optionsVi);
      s.ex.answer = best;
    }
    counts[best] = (counts[best] || 0) + 1;
  });
  cons.steps = cons.steps.concat(steps);
  for (const budget of [45, 60]) {
    const others = day.activities.filter(a => a !== cons);
    const longest = others.reduce((m, a) => (a.minutes[budget] > m.minutes[budget] ? a : m), others[0]);
    longest.minutes = Object.assign({}, longest.minutes, { [budget]: longest.minutes[budget] - 2 });
    cons.minutes = Object.assign({}, cons.minutes, { [budget]: cons.minutes[budget] + 2 });
  }
  if (day.provenance && day.provenance.aiReview) {
    const note = entry.review || REVIEW;
    day.provenance.aiReview = Object.assign({}, day.provenance.aiReview, { notes: `${day.provenance.aiReview.notes} ${note}` });
  }
  return day;
};
