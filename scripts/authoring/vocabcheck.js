// Usage: node vocabcheck.js NN — new vocab in week NN that already exists (by id or French form) in other weeks.
const fs=require('fs'),path=require('path');const wk=process.argv[2];
const dir=require('path').join(__dirname, '../../content/fr/source');const other={},mine=[];
for(const f of fs.readdirSync(dir).filter(f=>/^w\d\dd\d\d\.js$/.test(f))){const d=require(path.join(dir,f));
 for(const v of d.vocabulary){const key=v.fr.toLowerCase().replace(/^(le|la|les|l’|un|une) /,'');
  if(f.startsWith('w'+wk))mine.push([v.id,key,f]);else{other[v.id]=f;other['fr:'+key]=f;}}}
for(const [id,fr,f] of mine){if(other[id])console.log('ID',id,f,'already in',other[id]);if(other['fr:'+fr])console.log('FR',fr,f,'already in',other['fr:'+fr]);}
console.log('checked',mine.length);
