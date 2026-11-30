# Usage: python3 scripts/authoring/stamp.py notes.json [YYYY-MM-DD]   (notes.json: {"w05d01": "review notes", ...}); adds the created date and the published-ai-reviewed stamp with notes. Never sets humanReview.
import json, os, sys
notes = json.load(open(sys.argv[1])); date = sys.argv[2] if len(sys.argv) > 2 else __import__('datetime').date.today().isoformat()
for f, n in notes.items():
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../content/fr/source', f + '.js'); s = open(p).read()
    assert "day.reviewStatus = 'published-ai-reviewed'" not in s, f + ' already stamped'
    stamp = (f"day.provenance.created = '{date}';\n\n// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.\n"
             f"day.reviewStatus = 'published-ai-reviewed';\nday.provenance.aiReview = {{ date: '{date}', by: 'Claude (AI acting as French teacher) + automated QA', notes: {json.dumps(n, ensure_ascii=False)} }};\n\n")
    assert s.count('\nmodule.exports = day;') == 1
    open(p, 'w').write(s.replace('\nmodule.exports = day;', '\n' + stamp + 'module.exports = day;'))
print('stamped', len(notes))
