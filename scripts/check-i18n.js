// Checks that every interface key used in the code exists in English and Vietnamese.
const fs = require('fs'); const path = require('path');
global.window = {}; require('../src/i18n.js'); const T = window.LINGUA_I18N;
const src = ['app.js', 'player.js', 'views.js', 'actions.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n');
const keys = new Set([...src.matchAll(/\bt\('([a-zA-Z0-9._-]+)'/g)].map(m => m[1]).filter(k => !k.endsWith('.')));
const fam = {
  'nav.': ['today','journey','study','practice','grammar','vocabulary','pronunciation','reading','listening','writing','speaking','mistakes','assess','delf','progress','preferences','profile'],
  'navg.': ['learn','practice','review','exam','account'], 'tab.': ['today','journey','practice','progress','profile'],
  'comp.': ['vocabulary','grammar','listening','reading','pronunciation','writing','speaking','review'],
  'cstat.': ['none','provisional','developing','mastered','selfOnly'], 'focus.': ['new','listening','reading','writing','speaking','review'],
  'goal.': ['everyday','travel','abroad','work','academic','delf'], 'mod.': ['grammar','vocabulary','pronunciation','reading','listening','writing','speaking','mistakes','delf','preferences','study'],
  'modintro.': ['pronunciation','reading','listening','writing','speaking'], 'pos.': ['interjection','expression','adverb','adjective','noun','title'],
  'rate.': ['1','2','3','4'], 'ready.': ['1','2','3','4','5','6','7'], 'speak.': ['clear','practice'],
  'status.': ['notstarted','inprogress','completed','mastered','revision','unavailable','partial','available'], 'tag.': ['checkpoint','milestone'],
  'vstate.': ['new','due','learning','review','mastered'], 'onb.lvlsub.': ['pre-a1','a1','a2','b1','b2','unsure'], 'delf.link': ['1','2','3'],
  'pron.': ['alphabet','oral','nasal','r','yu','openclosed','silent','liaison','elision','enchainement','rhythm','intonation','connected'],
};
for (const [p, list] of Object.entries(fam)) list.forEach(x => keys.add(p + x));
const content = require('../content/fr/a1/week-01/day-01.json');
content.activities.forEach(a => a.steps.forEach(s => { if (s.ex) keys.add('topic.' + s.ex.topic); }));
let bad = 0;
for (const k of keys) for (const l of ['en', 'vi']) if (!T[l][k]) { console.log(`missing ${l}: ${k}`); bad++; }
const extra = Object.keys(T.en).filter(k => !T.vi[k]); extra.forEach(k => { console.log('vi lacks', k); bad++; });
console.log(bad ? `${bad} problems` : `i18n OK: ${keys.size} keys in en and vi`);
process.exit(bad ? 1 : 0);
