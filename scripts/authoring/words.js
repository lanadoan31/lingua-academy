// Print declared vs actual word counts of reading texts for a week: node words.js 05
const fs=require('fs'),p=require('path').join(__dirname, '../../content/fr/source')+'/';
for(const f of fs.readdirSync(p).filter(f=>f.startsWith('w'+process.argv[2]+'d'))){delete require.cache[p+f];const d=require(p+f);
 for(const a of d.activities)for(const s of a.steps)if(s.kind==='reading'){const t=s.paras.join(' ').replace(/\{\{([^|]+)\|[^}]+\}\}/g,'$1');const n=t.split(/[\s’']+/).filter(w=>/\p{L}/u.test(w)).length;console.log(s.id,s.words,n,Math.abs(s.words-n)>4?'<-- FIX':'');}}
