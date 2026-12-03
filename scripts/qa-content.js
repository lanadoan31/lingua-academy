// Automated content QA. Run: node scripts/qa-content.js [dayIdPrefix]
// Errors fail the build; warnings (mostly unknown words) are listed for the human/AI review pass.
// Spelling uses Hunspell (fr_FR, en_US, vi_VN) if installed; otherwise spelling is skipped with a warning.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const E = require('../src/engine.js');
const root = path.join(__dirname, '..');
const authDir = path.join(root, 'content/fr/source');
const only = process.argv[2] || '';
const days = fs.readdirSync(authDir).filter(f => /^w\d{2}d\d{2}\.js$/.test(f)).sort()
  .map(f => require(path.join(authDir, f))).filter(d => d.id.startsWith(only) || d.id.includes(only));
const allow = new Set(fs.readFileSync(path.join(root, 'content/fr/qa-allow.txt'), 'utf8').split(/\r?\n/).map(s => s.trim().toLowerCase()).filter(s => s && !s.startsWith('#')));

const errors = [], warns = [];
const err = (d, m) => errors.push(`${d}: ${m}`);
const warn = (d, m) => warns.push(`${d}: ${m}`);

// ---------- Collect strings ----------
function collect(day) {
  const fr = [], en = [], vi = [], frIntentionallyWrong = [];
  const addBi = o => { if (o && typeof o === 'object') { if (o.en) en.push(o.en); if (o.vi) vi.push(o.vi); } };
  for (const v of day.vocabulary) {
    fr.push(v.fr); if (v.plural) fr.push(v.plural); en.push(v.en); vi.push(v.vi);
    if (v.ex) { fr.push(v.ex.fr); en.push(v.ex.en); vi.push(v.ex.vi); }
    addBi(v.note); addBi(v.conj);
  }
  addBi(day.title); day.outcomes.forEach(addBi);
  for (const a of day.activities) {
    addBi(a.title); if (a.grammarTopic) addBi(a.grammarTopic.title);
    for (const s of a.steps) {
      addBi(s.heading); addBi(s.prompt); addBi(s.context);
      if (s.kind === 'ex') {
        const e = s.ex; addBi(e.prompt); addBi(e.explanation);
        if (e.type === 'mcq') { if (e.optionsVi) { en.push(...e.options); vi.push(...e.optionsVi); } else fr.push(...e.options); }
        if (e.type === 'text') { (e.wrongOnPurpose ? frIntentionallyWrong : fr).push(...e.accepted); if (e.frame) fr.push(e.frame); }
        if (e.type === 'order') fr.push(e.answer.join(' '));
        if (e.type === 'match') e.pairs.forEach(p => { fr.push(p[0]); addBi(p[1]); });
        if (e.audio) fr.push(e.audio);
        if (e.source) frIntentionallyWrong.push(e.source);
      }
      if (s.kind === 'info') for (const b of s.blocks) {
        if (b.text) addBi(b.text);
        if (b.items) b.items.forEach(i => Array.isArray(i) ? fr.push(i[0]) : addBi(i));
        if (b.head) b.head.forEach(addBi);
        if (b.rows) b.rows.forEach(r => r.forEach((c, i) => {
          if (typeof c === 'string') (b.t === 'mistakes' && i === 0 ? frIntentionallyWrong : b.t === 'conj' && i === 1 ? [] : fr).push(c); else addBi(c);
        }));
        if (b.verb) fr.push(b.verb);
      }
      if (s.kind === 'dialogue') { s.lines.forEach(l => { fr.push(l.fr); en.push(l.en); vi.push(l.vi); }); (s.glossary || []).forEach(g => { fr.push(g[0]); addBi(g[1]); }); }
      if (s.kind === 'reading') {
        s.paras.forEach(p => fr.push(p.replace(/\{\{([^|]+)\|[^}]+\}\}/g, '$1')));
        Object.values(s.annotations).forEach(n => { fr.push(n.fr); en.push(n.en); vi.push(n.vi); addBi(n.note); });
      }
      if (s.kind === 'repeat') s.items.forEach(i => fr.push(i.fr));
      if (s.kind === 'write') { fr.push(s.model); (s.hints || []).forEach(h => { addBi(h.label); addBi(h.miss); }); (s.checklist || []).forEach(addBi); }
      if (s.kind === 'speak') { fr.push(s.question, s.reference); }
    }
  }
  return { fr: fr.filter(Boolean), en: en.filter(Boolean), vi: vi.filter(Boolean), frIntentionallyWrong };
}

// ---------- Spelling via Hunspell ----------
let hunspellOK = true;
try { execFileSync('hunspell', ['-v'], { stdio: 'ignore' }); } catch (e) { hunspellOK = false; }
const cache = {};
function unknown(words, dict) {
  const key = dict; cache[key] = cache[key] || {};
  const todo = [...new Set(words)].filter(w => !(w in cache[key]));
  if (todo.length) {
    const out = execFileSync('hunspell', ['-i', 'utf-8', '-d', dict, '-l'], { input: todo.join('\n'), env: Object.assign({}, process.env, { LANG: 'C.UTF-8', LC_ALL: 'C.UTF-8' }) }).toString();
    const bad = new Set(out.split('\n').filter(Boolean));
    todo.forEach(w => { cache[key][w] = bad.has(w); });
  }
  return words.filter(w => cache[key][w]);
}
const tokens = s => String(s).replace(/\{\{([^|]+)\|[^}]+\}\}/g, '$1').replace(/\[[^\]]*\]/g, ' ')
  .split(/[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſƠ-ơƯ-ưẠ-ỹœŒæÆ’'-]+/).map(w => w.replace(/^[’'-]+|[’'-]+$/g, '')).filter(w => w.length > 1 && !/^[A-Z]{2,}$/.test(w));
// French elided forms: check the part after the apostrophe too, and accept known elision prefixes.
const ELIDED = /^(l|d|j|m|t|s|n|c|qu|jusqu|lorsqu|puisqu|quelqu|presqu)[’']/i;
function frWords(list) {
  const out = [];
  for (const s of list) for (let w of tokens(s)) {
    w = w.replace(/’/g, "'");
    if (ELIDED.test(w)) { const rest = w.replace(ELIDED, ''); if (rest) out.push(rest); continue; }
    w.split('-').forEach(p => p && p.length > 1 && out.push(p));
  }
  return out;
}

// ---------- Typography ----------
function frTypography(d, s) {
  if (/'/.test(s)) err(d, `straight apostrophe in French (use ’): “${s}”`);
  if (/"/.test(s)) err(d, `straight double quote in French (use « »): “${s}”`);
  if (/[^\s\u202F\u00A0«(—–-][?!;:»]/.test(s.replace(/\{\{[^}]*\}\}/g, 'x')) && !/https?:/.test(s)) err(d, `missing space before ? ! ; : or » in French: “${s}”`);
  if (/\s[,.]/.test(s)) err(d, `space before , or . in French: “${s}”`);
  if (/  /.test(s)) warn(d, `double space: “${s}”`);
}
function enViTypography(d, s, lang) {
  if (/(\w)'(\w)/.test(s)) err(d, `straight apostrophe in ${lang} (use ’): “${s.slice(0, 80)}”`);
  if (/\s[,.](\s|$)/.test(s)) err(d, `space before , or . in ${lang}: “${s.slice(0, 80)}”`);
}

// ---------- Labels for topics and parts of speech ----------
global.window = global.window || {}; require('../src/i18n.js'); const T = window.LINGUA_I18N;
const labels = require('../content/fr/source/_labels.js');
const hasLabel = (group, k) => ['en', 'vi'].every(l => (T[l] && T[l][group + '.' + k]) || (labels[group] && labels[group][k] && labels[group][k][l]));

// ---------- Run ----------
const vocabSeen = {};
const report = [];
for (const day of days) {
  const d = day.id;
  const { fr, en, vi } = collect(day);
  fr.forEach(s => frTypography(d, s));
  en.forEach(s => enViTypography(d, s, 'English'));
  vi.forEach(s => enViTypography(d, s, 'Vietnamese'));

  // Nouns: article ↔ gender, plural present
  for (const v of day.vocabulary) {
    if (!hasLabel('pos', v.pos.split(' ')[0])) err(d, `${v.id}: part of speech “${v.pos}” has no en/vi label`);
    if (v.pos === 'noun') {
      if (v.article === 'le' && v.gender !== 'm' && v.gender !== 'mf') err(d, `${v.id}: article le but gender ${v.gender}`);
      if (v.article === 'la' && v.gender !== 'f' && v.gender !== 'mf') err(d, `${v.id}: article la but gender ${v.gender}`);
      if (v.article === 'l’' && !/^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(v.fr)) err(d, `${v.id}: l’ before a consonant`);
      if ((v.article === 'le' || v.article === 'la') && /^[aeiouyàâäéèêëîïôöùûüœæ]/i.test(v.fr)) err(d, `${v.id}: ${v.article} before a vowel should be l’ (keep gender in “gender”)`);
    }
    const k = v.fr.toLowerCase();
    if (vocabSeen[k] && vocabSeen[k].day !== d && vocabSeen[k].en !== v.en) warn(d, `“${v.fr}” already taught in ${vocabSeen[k].day} as “${vocabSeen[k].en}”; now “${v.en}”`);
    if (!vocabSeen[k]) vocabSeen[k] = { day: d, en: v.en };
  }
  const usedWords = new Set(day.activities.flatMap(a => a.words || []));
  day.vocabulary.forEach(v => { if (!usedWords.has(v.id)) warn(d, `${v.id} is never shown as a flashcard`); });

  // Exercises
  const mcqAnswers = [];
  let exN = 0;
  for (const a of day.activities) for (const s of a.steps) {
    const [, wk, dy] = d.match(/-w(\d\d)-d(\d\d)$/);
    if (!s.id.startsWith(`w${wk}d${dy}`)) err(d, `${s.id}: step id should start with w${wk}d${dy}`);
    if (s.kind !== 'ex') continue;
    exN++;
    const e = s.ex;
    if (!e.topic) err(d, `${s.id}: missing topic`); else if (!hasLabel('topic', e.topic)) err(d, `${s.id}: topic “${e.topic}” has no en/vi label (add it to content/fr/source/_labels.js)`);
    if (e.type === 'mcq') {
      if (new Set(e.options).size !== e.options.length) err(d, `${s.id}: duplicate options`);
      mcqAnswers.push(e.answer);
      if (e.options.length < 2) err(d, `${s.id}: fewer than 2 options`);
    }
    if (e.type === 'text') {
      e.accepted.forEach(x => { if (E.gradeText(x, e.accepted) !== 'correct') err(d, `${s.id}: accepted answer “${x}” is not graded correct`); });
      if (e.dictation && E.gradeText(e.audio, e.accepted) !== 'correct') err(d, `${s.id}: dictation audio differs from accepted answers`);
      if (e.frame && !/___/.test(e.frame)) err(d, `${s.id}: frame has no ___ gap`);
    }
    if (e.type === 'order') {
      if (e.tokens.join('|') === e.answer.join('|')) err(d, `${s.id}: tokens are already in the right order`);
      if (E.gradeOrder(e.answer, e.answer) !== 'correct') err(d, `${s.id}: answer not graded correct`);
      (e.alts || []).forEach(a => { if (a.map(x => x.toLowerCase()).sort().join('|') !== e.tokens.map(x => x.toLowerCase()).sort().join('|')) err(d, `${s.id}: alternative order “${a.join(' ')}” does not use exactly the tokens`); });
    }
    if (e.type === 'match' && e.pairs.length < 3) warn(d, `${s.id}: only ${e.pairs.length} pairs`);
  }
  if (mcqAnswers.length >= 6) {
    const counts = {}; mcqAnswers.forEach(x => { counts[x] = (counts[x] || 0) + 1; });
    const top = Math.max(...Object.values(counts));
    if (top / mcqAnswers.length > 0.55) warn(d, `${Math.round(top / mcqAnswers.length * 100)}% of multiple-choice answers are in the same position`);
  }
  // Writing: the model must satisfy its own hints
  for (const a of day.activities) for (const s of a.steps) if (s.kind === 'write') {
    for (const h of s.hints || []) {
      let re; try { re = new RegExp(h.re, 'i'); } catch (x) { err(d, `${s.id}: bad hint regex ${h.re}`); continue; }
      if (!re.test(s.model)) err(d, `${s.id}: model answer fails hint /${h.re}/`);
      // \b only knows ASCII letters, so \b next to à, é, â… never matches. Use (?<![a-zà-ÿœ]) / (?![a-zà-ÿœ]) instead.
      const NA = /[À-ÿœŒ]/;
      const badB = /\\b[À-ÿœŒ]|[À-ÿœŒ]\\b/.test(h.re)
        || [...h.re.matchAll(/\\b\((?:\?:)?([^()]*)\)/g)].some(m => m[1].split('|').some(a => NA.test(a.charAt(0))))
        || [...h.re.matchAll(/\(([^()]*)\)\??\\b/g)].some(m => m[1].split('|').some(a => NA.test(a.replace(/(\[[^\]]*\]|[a-z])\?$/i, '').replace(/\?$/, '').slice(-1))));
      if (badB) err(d, `${s.id}: hint uses \\b next to an accented letter (never matches): /${h.re}/`);
    }
    if (!s.checklist || !s.checklist.length) err(d, `${s.id}: writing task needs a checklist`);
  }

  // Spelling
  const spell = {};
  if (hunspellOK) {
    const frBad = unknown(frWords(fr), 'fr_FR').filter(w => !allow.has(w.toLowerCase()));
    const enTok = en.flatMap(tokens).map(w => w.replace(/’/g, "'"));
    let enBad = unknown(enTok, 'en_GB'); enBad = unknown(enBad, 'en_US'); enBad = unknown(frWords(enBad), 'fr_FR'); enBad = unknown(enBad, 'vi_VN').filter(w => !allow.has(w.toLowerCase()));
    const viTok = vi.flatMap(tokens);
    let viBad = unknown(viTok, 'vi_VN'); viBad = unknown(frWords(viBad), 'fr_FR'); viBad = unknown(viBad, 'en_GB').filter(w => !allow.has(w.toLowerCase()));
    spell.fr = [...new Set(frBad)]; spell.en = [...new Set(enBad)]; spell.vi = [...new Set(viBad)];
    if (spell.fr.length) warn(d, `French words not in the dictionary: ${spell.fr.join(', ')}`);
    if (spell.en.length) warn(d, `English words not in the dictionary: ${spell.en.join(', ')}`);
    if (spell.vi.length) warn(d, `Vietnamese words not in the dictionary: ${spell.vi.join(', ')}`);
  }
  report.push({ d, exN, words: day.vocabulary.length, fr: fr.length, spell });
}
if (!hunspellOK) warns.push('Hunspell not installed: spelling checks skipped (apt-get install hunspell hunspell-fr hunspell-vi).');

const md = `# Automated content QA report\n\nGenerated by \`node scripts/qa-content.js\`. Errors block the build; warnings are reviewed by hand in the review pass.\n\n` +
  `| Day | Exercises | Words | French strings | Unknown fr / en / vi |\n|---|---|---|---|---|\n` +
  report.map(r => `| ${r.d} | ${r.exN} | ${r.words} | ${r.fr} | ${r.spell.fr ? `${r.spell.fr.length} / ${r.spell.en.length} / ${r.spell.vi.length}` : 'skipped'} |`).join('\n') +
  `\n\n## Errors (${errors.length})\n\n${errors.map(e => '- ' + e).join('\n') || 'None.'}\n\n## Warnings (${warns.length})\n\n${warns.map(e => '- ' + e).join('\n') || 'None.'}\n`;
if (!only) fs.writeFileSync(path.join(root, 'docs/QA_REPORT.md'), md);
warns.forEach(w => console.warn('warn:', w));
errors.forEach(e => console.error('ERROR:', e));
console.log(`QA: ${days.length} days, ${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
