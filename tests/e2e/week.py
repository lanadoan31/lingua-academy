"""End-to-end: play every authored day through the real UI, answering with each lesson's own answer key.
Fails if the app grades any keyed answer as wrong, if a day cannot be finished, or on any page error."""
import sys, json
from playwright.sync_api import sync_playwright
import os, pathlib
# LA_HTML picks the build to test (default: the split build dist/index.html; also dist/lingua-academy-single.html).
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
# Uses Playwright's bundled Chromium unless CHROMIUM_PATH points at another browser.
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors, wrong = [], []
CUR = """() => { const A = window.__LA, P = A.P; if (!P || P.finished) return null; const d = P.steps[P.si];
  const ref = d.id && A.STEP[d.id]; return { t: d.t, id: d.id || null, kind: ref ? ref.step.kind : null, ex: ref && ref.step.ex ? ref.step.ex : null,
  model: ref && ref.step.model || null, ans: P.ans[A.dkey(d)] || null }; }"""
with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    days = pg.evaluate("Object.keys(window.LINGUA_CONTENT.days).sort()")
    for day in days:
        pg.goto(URL + '#journey'); pg.wait_for_timeout(50)
        pg.evaluate("id => { document.querySelectorAll('details').forEach(d => d.open = true); }", day)
        pg.click(f'[data-act="openDay"][data-id="{day}"]')
        pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
        guard = 0
        while guard < 400:
            guard += 1
            if pg.locator('[data-act="closePlayer"]').count(): break
            c = pg.evaluate(CUR)
            ex = c['ex'] if c else None
            if c and c['t'] == 'flash':
                pg.click('[data-act="flip"]'); pg.click('[data-act="rate"][data-g="3"]'); continue
            elif ex and not (c['ans'] or {}).get('final'):
                if ex['type'] == 'mcq': pg.click(f'[data-act="mcq"][data-i="{ex["answer"]}"]')
                elif ex['type'] == 'text':
                    pg.locator('input[type=text]').first.fill(ex['accepted'][0]); pg.click('[data-act="checkText"]')
                elif ex['type'] == 'order':
                    used = set()
                    for tok in ex['answer']:
                        ti = next(i for i, x in enumerate(ex['tokens']) if x == tok and i not in used); used.add(ti)
                        pg.click(f'[data-act="pick"][data-ti="{ti}"]')
                    pg.click('[data-act="checkOrder"]')
                elif ex['type'] == 'match':
                    for i in range(len(ex['pairs'])):
                        pg.click(f'[data-act="mL"][data-i="{i}"]'); pg.click(f'[data-act="mR"][data-i="{i}"]')
                res = pg.evaluate(CUR)['ans']
                if not res or res.get('res') != 'correct': wrong.append(f"{c['id']}: graded {res and res.get('res')}")
            elif c and c['kind'] == 'write':
                pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="hints"]'); pg.click('[data-act="saveWriting"]')
            elif c and c['kind'] == 'speak':
                pg.click('[data-act="selfRate"][data-r="clear"]')
            nxt = pg.locator('[data-act="nextStep"]')
            assert not nxt.is_disabled(), f'{day}: stuck at ' + json.dumps(c)[:300]
            nxt.click()
        assert pg.locator('[data-act="closePlayer"]').count(), f'{day} did not finish'
        pg.click('[data-act="closePlayer"][data-to="today"]')
        state = pg.evaluate("JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))")
        assert day in state['completedDays'], f'{day} not marked complete'
        print('completed', day, 'steps', guard)
    pg.goto(URL + '#study'); pg.click('[data-act="replan"]'); t = pg.inner_text('main')
    nxt_week = len(days) // 6 + 1
    if len(days) >= 312:  # the whole course is authored: the planner says so instead of naming a next lesson
        assert 'You have finished all the planned curriculum.' in t, t[:600]
    else:
        assert f'Week {nxt_week}, day 1' in t, t[:600]
    for lang in ['vi', 'en']:
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', lang); pg.select_option('#pf-expl', lang)
        for r in ['today','journey','grammar','vocabulary','pronunciation','reading','listening','writing','speaking','mistakes','progress','delf']:
            pg.goto(URL + '#' + r); body = pg.inner_text('main')
            raw = [w for w in body.split() if w.startswith(('topic.', 'pos.', 'status.', 'comp.'))]
            assert not raw, f'untranslated keys on {r} ({lang}): {raw[:5]}'
    pg.screenshot(path='/tmp/week-journey.png', full_page=False)
    b.close()
print('wrong answers:', wrong); print('errors:', errors)
sys.exit(1 if (errors or wrong) else 0)
