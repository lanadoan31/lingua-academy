// Compact dump of one week's lessons for the review pass: every learner-facing string, answers and IPA.
// Usage: node dump.js 05 [en|vi|all]
const path = require('path'), fs = require('fs');
const dir = require('path').join(__dirname, '../../content/fr/source');
const wk = process.argv[2], mode = process.argv[3] || 'all';
const B = o => o && typeof o === 'object' ? (mode === 'en' ? o.en : mode === 'vi' ? o.vi : `${o.en} ‖ ${o.vi}`) : o;
for (const f of fs.readdirSync(dir).filter(f => f.startsWith('w' + wk + 'd')).sort()) {
  delete require.cache[path.join(dir, f)];
  const d = require(path.join(dir, f));
  console.log(`\n######## ${d.id} — ${B(d.title)}`);
  d.outcomes.forEach(o => console.log('OUT', B(o)));
  d.vocabulary.forEach(v => console.log(`V ${v.fr} [${v.ipa}] ${v.pos}${v.gender ? ' ' + v.gender + ' ' + v.article + ' pl:' + v.plural : ''} = ${v.en} ‖ ${v.vi} | ${v.ex.fr} = ${v.ex.en} ‖ ${v.ex.vi}${v.note ? ' | N: ' + B(v.note) : ''}${v.conj ? ' | C: ' + v.conj.en : ''}`));
  for (const a of d.activities) {
    console.log(`\n== ${a.id} (${a.minutes[45]}/${a.minutes[60]}) ${B(a.title)}${a.grammarTopic ? ' {' + a.grammarTopic.id + '}' : ''}`);
    for (const s of a.steps) {
      if (s.kind === 'info') { console.log(`[i] ${B(s.heading)}`); for (const b of s.blocks) {
        if (b.text) console.log(`  ${b.t}: ${B(b.text)}`);
        if (b.items) b.items.forEach(i => console.log(`  - ${Array.isArray(i) ? i.join(' [') + ']' : B(i)}`));
        if (b.rows) b.rows.forEach(r => console.log(`  | ${r.map(c => B(c)).join(' | ')}`));
      } }
      else if (s.kind === 'ex') { const e = s.ex; let line = `[${e.type}/${e.competency}/${e.topic}] ${s.id}: ${B(e.prompt)}`;
        if (e.audio) line += ` 🔊${e.audio}`;
        if (e.type === 'mcq') line += ` :: ${e.options.map((o, i) => (i === e.answer ? '*' : '') + o + (e.optionsVi ? '/' + e.optionsVi[i] : '')).join(' | ')}`;
        if (e.type === 'text') line += ` :: ${e.accepted.join(' ¦ ')}`;
        if (e.type === 'order') line += ` :: ${e.answer.join(' ')}`;
        if (e.type === 'match') line += ` :: ${e.pairs.map(p => p[0] + '=' + B(p[1])).join('; ')}`;
        console.log(line + `  → ${B(e.explanation)}`); }
      else if (s.kind === 'dialogue') { console.log(`[dlg] ${B(s.heading)} — ${B(s.context)}`); s.lines.forEach(l => console.log(`  ${l.sp}: ${l.fr} = ${mode === 'vi' ? l.vi : mode === 'en' ? l.en : l.en + ' ‖ ' + l.vi}`)); (s.glossary || []).forEach(g => console.log(`  gl ${g[0]} = ${B(g[1])}`)); }
      else if (s.kind === 'reading') { console.log(`[read] ${B(s.heading)} (${s.words}w)`); s.paras.forEach(p => console.log('  ' + p)); Object.entries(s.annotations).forEach(([k, n]) => console.log(`  ann ${n.fr} = ${n.en} ‖ ${n.vi}${n.note ? ' | ' + B(n.note) : ''}`)); }
      else if (s.kind === 'repeat') { console.log(`[rep] ${s.items.map(i => i.fr + ' [' + i.ipa + ']').join(' · ')}`); }
      else if (s.kind === 'write') { console.log(`[write] ${B(s.prompt)}\n  MODEL: ${s.model}\n  hints: ${s.hints.map(h => h.re).join(' , ')}\n  check: ${s.checklist.map(B).join(' / ')}`); }
      else if (s.kind === 'speak') { console.log(`[speak${s.optional45 ? '*' : ''}] ${B(s.prompt)} Q: ${s.question} REF: ${s.reference}`); }
    }
  }
}
