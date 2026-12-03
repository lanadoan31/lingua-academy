// Writes human-readable lesson documents (docs/content/week-NN.md) and a vocabulary/grammar index
// from the validated JSON packages in content/fr/. Generated files: do not edit by hand.
// Run: node scripts/export-content-docs.js  (also part of `npm run content`)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'content/fr/curriculum.json'), 'utf8'));
const outDir = path.join(root, 'docs/content');
fs.mkdirSync(outDir, { recursive: true });

const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/^day-\d\d\.json$/.test(f)) files.push(p); } })(path.join(root, 'content/fr'));
const days = files.map(f => JSON.parse(fs.readFileSync(f, 'utf8'))).sort((a, b) => a.week - b.week || a.day - b.day);

const en = o => (o && typeof o === 'object' ? o.en : o) || '';
const bi = o => (o && typeof o === 'object' ? `${o.en}  /  ${o.vi}` : o) || '';
const esc = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const cell = c => (typeof c === 'string' ? c : en(c));

function answerOf(ex) {
  switch (ex.type) {
    case 'mcq': return `**${ex.options[ex.answer]}** (option ${ex.answer + 1} of ${ex.options.length}: ${ex.options.join(' · ')})`;
    case 'text': return ex.accepted.map(a => `**${a}**`).join(' or ');
    case 'order': return [ex.answer, ...(ex.alts || [])].map(a => `**${a.join(' ')}**`).join(' or ');
    case 'match': return ex.pairs.map(p => `${p[0]} = ${en(p[1])}`).join('; ');
    default: return '';
  }
}

function blockMd(b) {
  switch (b.t) {
    case 'objective': case 'p': return `${en(b.text)}\n`;
    case 'tip': return `> Tip: ${en(b.text)}\n`;
    case 'compare': return `> Compare: ${en(b.text)}\n`;
    case 'list': return b.items.map(i => `- ${en(i)}`).join('\n') + '\n';
    case 'say': return b.items.map(i => `- ${i[0]} [${i[1]}]`).join('\n') + '\n';
    case 'table': return `| ${b.head.map(h => esc(en(h)) || ' ').join(' | ')} |\n|${b.head.map(() => '---').join('|')}|\n${b.rows.map(r => `| ${r.map(c => esc(cell(c))).join(' | ')} |`).join('\n')}\n`;
    case 'conj': return `Conjugation of **${b.verb}**:\n\n| Form | IPA | Meaning |\n|---|---|---|\n${b.rows.map(r => `| ${r[0]} | [${r[1]}] | ${esc(en(r[2]))} |`).join('\n')}\n`;
    case 'patterns': return `| Phrase | When to use | Meaning |\n|---|---|---|\n${b.rows.map(r => `| ${esc(r[0])} | ${esc(en(r[1]))} | ${esc(en(r[2]))} |`).join('\n')}\n`;
    case 'examples': return b.rows.map(r => `- ${r[0]} — ${en(r[1])}`).join('\n') + '\n';
    case 'mistakes': return `| Not this | Say this | Why |\n|---|---|---|\n${b.rows.map(r => `| ${esc(r[0])} | ${esc(r[1])} | ${esc(en(r[2]))} |`).join('\n')}\n`;
    case 'reveal': return b.rows.map(r => `- ${en(r[0])} → ${r[1]}`).join('\n') + '\n';
    default: return `(block type ${b.t})\n`;
  }
}

function stepMd(s) {
  const out = [];
  switch (s.kind) {
    case 'info':
      out.push(`#### ${en(s.heading)}\n`); s.blocks.forEach(b => out.push(blockMd(b))); break;
    case 'ex': {
      const ex = s.ex;
      out.push(`- **${s.id}** (${ex.type}, ${ex.competency}, topic: ${ex.topic}) — ${en(ex.prompt)}${ex.frame ? ` Frame: “${ex.frame}”.` : ''}${ex.audio ? ` Audio: “${ex.audio}”.` : ''}`);
      out.push(`  - Answer: ${answerOf(ex)}`);
      if (ex.type === 'order') out.push(`  - Tokens shown: ${ex.tokens.join(' / ')}`);
      out.push(`  - Explanation: ${en(ex.explanation)}`);
      break;
    }
    case 'dialogue':
      out.push(`#### Dialogue: ${en(s.heading)}\n\n${en(s.context)}\n`);
      s.lines.forEach(l => out.push(`- **${l.sp}:** ${l.fr} — _${l.en}_`));
      if (s.glossary) out.push(`\nGlossary: ${s.glossary.map(g => `${g[0]} = ${en(g[1])}`).join('; ')}`);
      out.push(''); break;
    case 'reading':
      out.push(`#### Reading: ${en(s.heading)} (${s.words} words, ${s.origin})\n`);
      s.paras.forEach(p => out.push(`> ${p.replace(/\{\{([^|]+)\|[^}]+\}\}/g, '$1')}\n>`));
      out.push(`\nAnnotations: ${Object.values(s.annotations).map(a => `${a.fr} = ${a.en}`).join('; ')}\n`); break;
    case 'repeat':
      out.push(`#### Listen and repeat: ${en(s.heading)}\n`); s.items.forEach(i => out.push(`- ${i.fr} [${i.ipa}]`)); out.push(''); break;
    case 'write':
      out.push(`#### Writing task (${s.id})\n\n${en(s.prompt)}\n\nModel answer: ${s.model}\n\nAutomatic hints check: ${(s.hints || []).map(h => en(h.label).replace(/\.$/, '')).join('; ')}.\n\nLearner checklist: ${(s.checklist || []).map(en).join(' ')}\n`); break;
    case 'speak':
      out.push(`#### Speaking task (${s.id})${s.optional45 ? ' — optional in 45-minute mode' : ''}\n\n${en(s.prompt)}\n\nPrompt audio: ${s.question}\n\nModel answer: ${s.reference}\n`); break;
  }
  return out.join('\n');
}

const vocabIndex = [], grammarIndex = [];
const byWeek = {};
days.forEach(d => (byWeek[d.week] = byWeek[d.week] || []).push(d));
for (const [week, list] of Object.entries(byWeek)) {
  const w = manifest.weeks.find(x => x.week === +week);
  let md = `# Week ${week} — ${w.title.en}\n\nGenerated from content/fr/${w.level}/week-${String(week).padStart(2, '0')}/*.json by scripts/export-content-docs.js. Do not edit; edit content/fr/source/ instead.\n\nFocus: ${w.focus.en}\n\nAll learner-facing text exists in English and Vietnamese in the JSON; this document shows English only, except vocabulary.\n`;
  for (const d of list) {
    const ex = d.activities.flatMap(a => a.steps).filter(s => s.kind === 'ex').length;
    md += `\n---\n\n## Day ${d.day} — ${en(d.title)}\n\nID \`${d.id}\` · level ${d.level} · status \`${d.reviewStatus}\` · ${d.activities.length} activities · ${ex} graded exercises · ${d.vocabulary.length} new words\n\n`;
    md += `Outcomes:\n${d.outcomes.map(o => `- ${o.en}`).join('\n')}\n`;
    if (d.provenance && d.provenance.aiReview) md += `\nAI review notes: ${d.provenance.aiReview.notes}\n`;
    if (d.vocabulary.length) {
      md += `\n### Vocabulary\n\n| French | Gender | Plural | IPA | English | Vietnamese | Example |\n|---|---|---|---|---|---|---|\n`;
      d.vocabulary.forEach(v => {
        md += `| ${esc((v.article && v.article !== 'les' ? (v.article === 'l’' ? 'l’' : v.article + ' ') : '') + v.fr)} | ${v.gender === 'mf' ? 'm/f' : v.gender || '—'} | ${esc(v.plural || '—')} | [${esc(v.ipa)}] | ${esc(v.en)} | ${esc(v.vi)} | ${esc(v.ex.fr)} |\n`;
        vocabIndex.push({ fr: v.fr, article: v.article, gender: v.gender, en: v.en, vi: v.vi, where: `W${week} D${d.day}` });
      });
    }
    for (const a of d.activities) {
      md += `\n### ${en(a.title)} (${a.type}; ${a.minutes[45]} min / ${a.minutes[60]} min)\n\n`;
      if (a.grammarTopic) { md += `Grammar topic: ${en(a.grammarTopic.title)} (\`${a.grammarTopic.id}\`)\n\n`; grammarIndex.push({ id: a.grammarTopic.id, title: en(a.grammarTopic.title), where: `W${week} D${d.day}` }); }
      md += a.steps.map(stepMd).join('\n') + '\n';
    }
  }
  fs.writeFileSync(path.join(outDir, `week-${String(week).padStart(2, '0')}.md`), md);
}

vocabIndex.sort((a, b) => a.fr.localeCompare(b.fr, 'fr'));
fs.writeFileSync(path.join(outDir, 'VOCABULARY_INDEX.md'), `# Vocabulary index\n\nEvery word taught so far (${vocabIndex.length}), alphabetical. Generated by scripts/export-content-docs.js.\n\n| French | Article | Gender | English | Vietnamese | Taught in |\n|---|---|---|---|---|---|\n` +
  vocabIndex.map(v => `| ${esc(v.fr)} | ${v.article || '—'} | ${v.gender || '—'} | ${esc(v.en)} | ${esc(v.vi)} | ${v.where} |`).join('\n') + '\n');
fs.writeFileSync(path.join(outDir, 'GRAMMAR_INDEX.md'), `# Grammar index\n\nGrammar topics taught so far, in course order. Generated by scripts/export-content-docs.js.\n\n| Topic ID | Title | Taught in |\n|---|---|---|\n` +
  grammarIndex.map(g => `| \`${g.id}\` | ${esc(g.title)} | ${g.where} |`).join('\n') + '\n');
console.log(`docs/content: ${Object.keys(byWeek).length} week files, ${vocabIndex.length} words, ${grammarIndex.length} grammar topics`);
