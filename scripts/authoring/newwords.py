# Usage: python3 scripts/authoring/newwords.py NN — lists words in week NN’s French strings that appear in no earlier week and not in VOCABULARY_INDEX; review the list by hand (names, annotated words and new vocabulary are expected).
import re,glob,sys
N=int(sys.argv[1])
tok=lambda t: set(re.findall(r"[a-zà-ÿœæ]+(?:-[a-zà-ÿœ]+)*", t.lower().replace('’',"'")))
old=set()
for f in glob.glob('content/fr/source/w*.js'):
    w=int(f.split('/')[-1][1:3])
    if w<N: old|=tok(open(f).read())
old|=tok(open('docs/content/VOCABULARY_INDEX.md').read())
# only French strings: fr fields, paras, model, reference, question, frame, audio, options lists, dialogue fr
new={}
for f in sorted(glob.glob(f'content/fr/source/w{N:02d}d*.js')):
    s=open(f).read()
    frs=re.findall(r"(?:fr|model|reference|question|frame|audio):\s*'((?:[^'\\]|\\.)*)'",s)
    frs+=re.findall(r"paras:\s*\[(.*?)\]\s*,\s*\n",s,re.S)
    frs+=re.findall(r"\n\s+'([^']*)',",s)
    for t in frs:
        for w in tok(t):
            if w not in old: new.setdefault(w,set()).add(f[-6:-3])
print(' '.join(f"{w}({','.join(sorted(v))})" for w,v in sorted(new.items())))
