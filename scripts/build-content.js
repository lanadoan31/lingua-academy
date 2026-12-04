// Validates content packages, writes JSON packages, a coverage report and the app bundle.
// Usage: node scripts/build-content.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'content/fr/curriculum.json'), 'utf8'));
const authDir = path.join(root, 'content/fr/source');
const packages = fs.readdirSync(authDir).filter(f => /^w\d{2}d\d{2}\.js$/.test(f)).sort().map(f => require(path.join(authDir, f)));
const levelOfWeek = Object.fromEntries(manifest.weeks.map(w => [w.week, w.level]));

const errors = [];
const warn = [];
const ids = new Set();
const seen = (id, where) => { if (!id) errors.push(`Missing id in ${where}`); else if (ids.has(id)) errors.push(`Duplicate id: ${id}`); else ids.add(id); };
const bi = (o, where) => { if (!o || typeof o !== 'object' || !o.en || !o.vi) errors.push(`Missing en/vi translation: ${where}`); };
const dayIds = new Set(manifest.weeks.flatMap(w => w.days.map(d => d.id)));

for (const w of manifest.weeks) { seen(w.id, 'week'); bi(w.title, w.id + '.title'); bi(w.focus, w.id + '.focus'); w.days.forEach(d => seen(d.id, 'manifest day')); }

for (const day of packages) {
  const where = day.id;
  if (!dayIds.has(day.id)) errors.push(`${where}: not in curriculum manifest`);
  bi(day.title, where + '.title');
  for (const p of day.prerequisites || []) if (!dayIds.has(p)) errors.push(`${where}: invalid prerequisite ${p}`);
  const outcomeIds = new Set(day.outcomes.map(o => (bi(o, o.id), o.id)));
  const vocabIds = new Set();
  for (const v of day.vocabulary) {
    seen(v.id, 'vocab'); vocabIds.add(v.id);
    if (!v.fr || !v.en || !v.vi || !v.ipa || !v.pos) errors.push(`${v.id}: incomplete vocabulary entry`);
    if (v.pos === 'noun' && (!v.gender || !v.article || !v.plural)) errors.push(`${v.id}: noun needs gender, article and plural`);
    if (!v.ex || !v.ex.fr || !v.ex.en || !v.ex.vi) errors.push(`${v.id}: example needs fr/en/vi`);
    if (v.note) bi(v.note, v.id + '.note');
    if (v.conj) bi(v.conj, v.id + '.conj');
  }
  let mins45 = 0, mins60 = 0, exCount = 0;
  for (const a of day.activities) {
    seen(a.id, 'activity'); bi(a.title, a.id + '.title');
    mins45 += a.minutes[45]; mins60 += a.minutes[60];
    for (const o of a.outcomes || []) if (!outcomeIds.has(o)) errors.push(`${a.id}: unknown outcome ${o}`);
    for (const w of a.words || []) if (!vocabIds.has(w)) errors.push(`${a.id}: unknown word ${w}`);
    for (const s of a.steps) {
      seen(s.id, 'step');
      if (s.heading) bi(s.heading, s.id + '.heading');
      if (s.prompt) bi(s.prompt, s.id + '.prompt');
      if (s.kind === 'ex') {
        exCount++;
        const e = s.ex;
        bi(e.prompt, s.id + '.prompt'); bi(e.explanation, s.id + '.explanation');
        if (!e.competency) errors.push(`${s.id}: missing competency`);
        if (e.type === 'mcq' && (typeof e.answer !== 'number' || !e.options || e.answer >= e.options.length)) errors.push(`${s.id}: invalid mcq answer`);
        if (e.type === 'mcq' && e.optionsVi && e.optionsVi.length !== e.options.length) errors.push(`${s.id}: optionsVi length mismatch`);
        if (e.type === 'text' && (!e.accepted || !e.accepted.length)) errors.push(`${s.id}: missing accepted answers`);
        if (e.type === 'order' && (!e.answer || [...e.tokens].sort().join('|') !== [...e.answer].sort().join('|'))) errors.push(`${s.id}: order tokens/answer mismatch`);
        if (e.type === 'match') e.pairs.forEach((p, i) => bi(p[1], `${s.id}.pair${i}`));
      }
      if (s.kind === 'reading') {
        for (const para of s.paras) for (const m of para.matchAll(/\{\{[^|]+\|([^}]+)\}\}/g)) if (!s.annotations[m[1]]) errors.push(`${s.id}: missing annotation ${m[1]}`);
      }
      if (s.kind === 'dialogue') s.lines.forEach((l, i) => { if (!l.fr || !l.en || !l.vi) errors.push(`${s.id}.line${i}: needs fr/en/vi`); });
    }
  }
  if (mins45 > 45) errors.push(`${where}: 45-minute estimates total ${mins45}`);
  if (mins60 > 60) errors.push(`${where}: 60-minute estimates total ${mins60}`);
  if (exCount < 8) warn.push(`${where}: only ${exCount} exercises`);
  console.log(`${where}: ${day.activities.length} activities, ${exCount} exercises, ${day.vocabulary.length} words, ${mins45}/${mins60} min`);
}

if (errors.length) { console.error('\nVALIDATION FAILED\n' + errors.join('\n')); process.exit(1); }
warn.forEach(w => console.warn('warning:', w));

// Write JSON packages
for (const day of packages) {
  const dir = path.join(root, 'content/fr', levelOfWeek[day.week], `week-${String(day.week).padStart(2, '0')}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `day-${String(day.day).padStart(2, '0')}.json`), JSON.stringify(day, null, 2));
}

// Coverage report
const available = new Set(packages.filter(p => p.reviewStatus.startsWith('published')).map(p => p.id));
const aiRev = new Set(packages.filter(p => p.provenance && p.provenance.aiReview).map(p => p.id));
const humanRev = new Set(packages.filter(p => p.provenance && p.provenance.humanReview).map(p => p.id));
const rows = manifest.weeks.map(w => {
  const n = set => w.days.filter(d => set.has(d.id)).length;
  const a = n(available);
  return `| ${w.week} | ${w.title.en} | 6 | ${a} | ${n(aiRev)} | ${n(humanRev)} | ${a} | ${6 - a} |`;
});
const total = manifest.weeks.length * 6;
fs.writeFileSync(path.join(root, 'docs/CURRICULUM_CONTENT_STATUS.md'),
`# Curriculum content status

Generated by \`node scripts/build-content.js\`. This tracks real lesson content, separately from the curriculum outline.

- Planned core sessions: ${total}
- Authored and structurally validated sessions: ${available.size}
- Checked in the AI expert review pass (see docs/REVIEW_LOG.md): ${aiRev.size}
- Linguistically reviewed by a qualified person: ${humanRev.size}
- Published as practice: ${available.size}
- Missing: ${total - available.size}

“AI-reviewed” means a second, documented review pass by the same AI acting as a French teacher, plus automated spelling and consistency checks. It is not a substitute for review by a qualified human teacher.

| Week | Theme | Planned | Authored | AI-reviewed | Teacher-reviewed | Published | Missing |
|---|---|---|---|---|---|---|---|
${rows.join('\n')}
`);

// App bundle
// Authored lessons give their real titles to the roadmap (the outline only has titles for some days).
const titled = JSON.parse(JSON.stringify(manifest));
const byId = Object.fromEntries(packages.map(p => [p.id, p]));
titled.weeks.forEach(w => w.days.forEach(d => { if (byId[d.id]) d.title = byId[d.id].title; }));
// The bundle carries only an outline of each authored day (enough for the planner, roadmap and module lists).
// Full steps and vocabulary go into one file per week, loaded on demand by the app (src/content-weeks/week-NN.js).
const outline = d => ({ id: d.id, language: d.language, level: d.level, week: d.week, day: d.day, version: d.version, reviewStatus: d.reviewStatus,
  title: d.title, outline: true,
  activities: d.activities.map(a => ({ id: a.id, type: a.type, skill: a.skill, minutes: a.minutes, outcomes: a.outcomes, title: a.title, grammarTopic: a.grammarTopic })) });
const vocabWeek = {};
packages.forEach(p => p.vocabulary.forEach(v => { vocabWeek[v.id] = p.week; }));
const weeks = [...new Set(packages.map(p => p.week))].sort((a, b) => a - b);
// Placement test: resolve the curated step IDs to the lessons' own steps (content/fr/source/_placement.js).
const placementSrc = require('../content/fr/source/_placement.js');
const stepIndex = {};
packages.forEach(p => p.activities.forEach(a => a.steps.forEach(s => { stepIndex[s.id] = { dayId: p.id, actId: a.id, step: s }; })));
const placement = { passMark: placementSrc.passMark, bands: placementSrc.bands.map(b => ({ level: b.level, items: b.items.map(id => {
  const x = stepIndex[id];
  if (!x) throw new Error(`placement: step ${id} not found`);
  if (x.step.kind !== 'ex' || x.step.ex.type !== 'mcq') throw new Error(`placement: step ${id} must be a multiple-choice exercise`);
  return x;
}) })) };
if (placement.bands.some(b => b.items.length < placement.passMark)) throw new Error('placement: a level has fewer items than the pass mark');
// « Le Carnet de France » cultural stamps (content/fr/source/_stamps.js): every enabled stamp needs real day IDs and known art.
const stampSrc = require('../content/fr/source/_stamps.js');
const stampArt = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(root, 'src/stamp-art.js'), 'utf8'))(w); return w.LINGUA_STAMP_ART || {}; })();
const stampIds = new Set();
stampSrc.stamps.forEach(s => {
  if (stampIds.has(s.id)) throw new Error(`stamps: duplicate id ${s.id}`); stampIds.add(s.id);
  if (!stampArt[s.art]) throw new Error(`stamps: ${s.id} uses unknown art ${s.art}`);
  if (stampSrc.families.indexOf(s.family) === -1) throw new Error(`stamps: ${s.id} has unknown family ${s.family}`);
  if (['enabled', 'draft'].indexOf(s.status) === -1) throw new Error(`stamps: ${s.id} has bad status`);
  if (s.status === 'enabled') {
    if (!s.days.length) throw new Error(`stamps: enabled ${s.id} has no days`);
    s.days.forEach(d => { if (!byId[d]) throw new Error(`stamps: ${s.id} maps to unknown day ${d}`); });
    if (!s.note || !s.note.fr || !s.note.en || !s.note.vi || !(s.vocab || []).length) throw new Error(`stamps: ${s.id} needs a note in fr/en/vi and vocabulary`);
  }
});
// Only enabled stamps reach the app: drafts are designs waiting for a lesson (docs/design/carnet-de-france/CATALOG.md).
const stamps = { families: stampSrc.families, list: stampSrc.stamps.filter(s => s.status === 'enabled') };
const bundle = { manifest: titled, days: Object.fromEntries(packages.map(p => [p.id, outline(p)])), weeks, vocabWeek, weekData: {}, placement, stamps };
const labels = require('../content/fr/source/_labels.js');
const extraStrings = { en: {}, vi: {} };
for (const [group, map] of Object.entries(labels)) for (const [k, v] of Object.entries(map)) { extraStrings.en[group + '.' + k] = v.en; extraStrings.vi[group + '.' + k] = v.vi; }
fs.writeFileSync(path.join(root, 'src/content.bundle.js'), 'window.LINGUA_CONTENT = ' + JSON.stringify(bundle) + ';\n' +
  'window.LINGUA_WEEK = function (n, days) { var C = window.LINGUA_CONTENT; C.weekData[n] = days; if (C.onWeek) C.onWeek(n); };\n' +
  '(function (x, T) { if (!T) return; for (var l in x) { T[l] = T[l] || {}; for (var k in x[l]) if (!T[l][k]) T[l][k] = x[l][k]; } })(' + JSON.stringify(extraStrings) + ', window.LINGUA_I18N);\n');
const weekDir = path.join(root, 'src/content-weeks');
fs.rmSync(weekDir, { recursive: true, force: true });
fs.mkdirSync(weekDir, { recursive: true });
for (const w of weeks) {
  const days = Object.fromEntries(packages.filter(p => p.week === w).map(p => [p.id, p]));
  fs.writeFileSync(path.join(weekDir, `week-${String(w).padStart(2, '0')}.js`), `window.LINGUA_WEEK(${w}, ${JSON.stringify(days)});\n`);
}
console.log(`OK — ${available.size}/${total} sessions available. Bundle and ${weeks.length} week files written.`);
