// Generates docs/FRENCH_CURRICULUM.md from the manifest.
const fs = require('fs'); const path = require('path');
const m = require('../content/fr/curriculum.json');
let md = `# French curriculum — 52-week roadmap\n\nGenerated from \`content/fr/curriculum.json\` by \`node scripts/build-docs.js\`. ${m.note}\n\nSchedule: 6 study sessions per week (312 core sessions), 45 or 60 minutes each; day 7 is optional review, immersion or rest. Weekly cycle: day 1 new grammar and vocabulary, day 2 listening and pronunciation, day 3 reading, day 4 grammar and writing, day 5 speaking, day 6 review and weekly assessment.\n`;
for (const s of m.stages) {
  md += `\n## ${s.en} (weeks ${s.from}–${s.to})\n\n| Week | Theme | Focus | Assessment |\n|---|---|---|---|\n`;
  m.weeks.filter(w => w.stage === s.id).forEach(w => { md += `| ${w.week} | ${w.title.en} | ${w.focus.en} | ${w.tag === 'checkpoint' ? 'Four-week checkpoint' : w.tag === 'milestone' ? 'Level milestone' : 'Weekly review'} |\n`; });
}
md += `\nExtension weeks are generated per learner when assessments show gaps; they can occur before or after week 52 and never alter the core roadmap.\n`;
fs.writeFileSync(path.join(__dirname, '../docs/FRENCH_CURRICULUM.md'), md);
console.log('docs/FRENCH_CURRICULUM.md written');
