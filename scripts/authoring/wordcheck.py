# Usage: python3 scripts/authoring/wordcheck.py mot "deux mots" … — shows each word/phrase in VOCABULARY_INDEX (and where) and which weeks’ source files contain it.
import sys,re,glob
idx=open('docs/content/VOCABULARY_INDEX.md').read().splitlines()
rows=[l.split('|') for l in idx if l.startswith('| ')]
src={}
for f in sorted(glob.glob('content/fr/source/w*.js')):
    src[f[-9:-3]]=open(f).read().lower()
for w in sys.argv[1:]:
    wl=w.lower()
    hits=[r[1].strip()+'('+r[-2].strip()+')' for r in rows if re.search(r'(^|[ ’\'])'+re.escape(wl)+r'($|[ ,])', r[1].strip().lower())]
    pat=re.compile(r'(?<![a-zà-ÿœ])'+re.escape(wl)+r'(?![a-zà-ÿœ])')
    weeks=sorted({k[:3] for k,v in src.items() if pat.search(v)})
    print(f"{w:16} idx:{';'.join(hits)[:70]:70} src:{','.join(weeks)[:60]}")
