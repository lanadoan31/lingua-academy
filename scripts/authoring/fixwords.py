# Usage: python3 scripts/authoring/fixwords.py NN — sets each reading text's `words:` in week NN to the count from words.js.
import os, re, subprocess, sys
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); wk = sys.argv[1].zfill(2)
out = subprocess.run(['node', 'scripts/authoring/words.js', wk], cwd=root, capture_output=True, text=True).stdout
for line in out.splitlines():
    parts = line.split()
    if len(parts) < 3 or parts[1] == parts[2]: continue
    tid, n = parts[0], parts[2]; p = os.path.join(root, 'content/fr/source', tid[:6] + '.js'); s = open(p).read()
    i = s.index(f"id: '{tid}'"); m = re.compile(r'words: \d+').search(s, i)
    s = s[:m.start()] + f'words: {n}' + s[m.end():]; open(p, 'w').write(s); print('fixed', tid, n)
