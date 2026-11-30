# Usage: python3 scripts/authoring/charfacts.py facts.json
# facts.json: {"Linh Nguyen": "Week 14: …", "Mei": "…"} — appends each text to the end of the facts cell
# of that character's row in docs/CHARACTERS.md (the row must start with "| <name> |").
import json, os, re, sys
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../docs/CHARACTERS.md')
lines = open(p).read().split('\n'); facts = json.load(open(sys.argv[1]))
for name, extra in facts.items():
    rows = [k for k, l in enumerate(lines) if l.startswith('| ' + name + ' |')]
    assert len(rows) == 1, f'{name}: {len(rows)} rows'
    l = lines[rows[0]]; m = re.search(r' \| [^|]*\|$', l)  # last cell ("First seen")
    lines[rows[0]] = l[:m.start()] + ' ' + extra + l[m.start():]
open(p, 'w').write('\n'.join(lines)); print('updated', len(facts))
