"""End-to-end: scored assessments. The Week 4 test is locked until days 1–5 are complete; taken with the
answer key it reaches the target; taken again with wrong first answers it does not, and the misses go to
the Mistake Notebook. Also checks the Today and Progress cards and that no raw i18n keys show."""
import sys, json, os, pathlib
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []
CUR = """() => { const A = window.__LA, P = A.P; if (!P || P.finished) return null; const d = P.steps[P.si];
  const ref = d.id && A.STEP[d.id]; return { t: d.t, id: d.id || null, kind: ref ? ref.step.kind : null, ex: ref && ref.step.ex ? ref.step.ex : null,
  model: ref && ref.step.model || null, ans: P.ans[A.dkey(d)] || null }; }"""
STATE = "JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))"


def answer(pg, ex, right):
    if ex['type'] == 'mcq':
        i = ex['answer'] if right else (ex['answer'] + 1) % len(ex['options'])
        pg.click(f'[data-act="mcq"][data-i="{i}"]')
    elif ex['type'] == 'text':
        pg.locator('input[type=text]').first.fill(ex['accepted'][0] if right else 'zzz'); pg.click('[data-act="checkText"]')
    elif ex['type'] == 'order':
        seq = ex['answer'] if right else list(reversed(ex['answer']))
        if not right and seq == ex['answer']: seq = ex['answer']  # a one-token order item cannot be wrong
        used = set()
        for tok in seq:
            ti = next(i for i, x in enumerate(ex['tokens']) if x == tok and i not in used); used.add(ti)
            pg.click(f'[data-act="pick"][data-ti="{ti}"]')
        pg.click('[data-act="checkOrder"]')
    elif ex['type'] == 'match':
        for i in range(len(ex['pairs'])):
            pg.click(f'[data-act="mL"][data-i="{i}"]'); pg.click(f'[data-act="mR"][data-i="{i}"]')


def play(pg, right):
    for _ in range(600):
        if pg.locator('[data-act="closePlayer"]').count(): return
        c = pg.evaluate(CUR); ex = c['ex'] if c else None
        if c and c['t'] == 'flash':
            pg.click('[data-act="flip"]'); pg.click('[data-act="rate"][data-g="3"]'); continue
        if ex and not (c['ans'] or {}).get('final'):
            answer(pg, ex, right)
            for _ in range(4):  # after a wrong first answer, finish the item the way a learner would
                a = pg.evaluate(CUR)['ans'] or {}
                if a.get('final') or not pg.locator('[data-act="nextStep"]').is_disabled(): break
                answer(pg, ex, True)
        elif c and c['kind'] == 'write':
            pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="hints"]'); pg.click('[data-act="saveWriting"]')
        elif c and c['kind'] == 'speak':
            pg.click('[data-act="selfRate"][data-r="clear"]')
        nxt = pg.locator('[data-act="nextStep"]')
        assert not nxt.is_disabled(), 'stuck at ' + json.dumps(c)[:300]
        nxt.click()
    raise AssertionError('test did not finish')


with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')

    pg.goto(URL + '#assess'); t = pg.inner_text('main')
    assert 'Week 4' in t and 'Week 48' in t and 'not official pass marks' in t, t[:800]
    assert not pg.locator('[data-act="takeAssess"]').count(), 'a test is open before its week is studied'
    assert 'Opens when days 1–5 of Week 4 are complete.' in t
    pg.goto(URL + '#today'); assert 'Week 4' in pg.inner_text('main')

    # Mark Week 4 days 1–5 complete (as if studied), then the Week 4 test opens.
    pg.evaluate("""() => { const A = window.__LA; for (let d = 1; d <= 5; d++) A.S.completedDays['fr-a1-w04-d0' + d] = Date.now(); A.save(); }""")
    pg.goto(URL + '#assess'); pg.reload()
    btn = pg.locator('[data-act="takeAssess"][data-w="4"]'); assert btn.count() == 1
    btn.click(); pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps && window.__LA.P.assess')
    play(pg, True)
    t = pg.inner_text('main'); s = pg.evaluate(STATE)
    assert len(s['assessments']) == 1, s['assessments']
    r = s['assessments'][0]
    assert r['week'] == 4 and r['dayId'] == 'fr-a1-w04-d06' and r['passed'] and r['pct'] == 1 and r['coverage'] == 1, r
    assert 'Target reached' in t and 'not an official result' in t, t[:600]
    assert 'fr-a1-w04-d06' in s['completedDays'], 'the test day was not completed'
    pg.click('[data-act="closePlayer"][data-to="assess"]')
    assert 'Take again' in pg.inner_text('main')

    # Second attempt with wrong first answers: not at target, misses go to the notebook.
    open_before = pg.evaluate("window.__LA.openMistakes().length")
    pg.click('[data-act="takeAssess"][data-w="4"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.assess')
    play(pg, False)
    s = pg.evaluate(STATE); r2 = s['assessments'][-1]
    assert len(s['assessments']) == 2 and not r2['passed'] and r2['pct'] < 0.75 and r2['weak'], r2
    assert 'Not yet' in pg.inner_text('main')
    assert pg.evaluate("window.__LA.openMistakes().length") > open_before, 'misses did not reach the Mistake Notebook'
    pg.click('[data-act="closePlayer"][data-to="assess"]')
    summary = pg.evaluate("window.__LA.E.assessmentSummary(window.__LA.S.assessments)[4]")
    assert summary['tries'] == 2 and summary['passed'] and summary['best']['pct'] == 1, summary

    pg.goto(URL + '#progress'); assert '2 test attempt(s); 1 test(s) at target.' in pg.inner_text('main')
    for lang in ['vi', 'en']:
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', lang)
        for r in ['assess', 'today', 'progress']:
            pg.goto(URL + '#' + r); body = pg.inner_text('main')
            raw = [w for w in body.split() if w.startswith(('assess.', 'prog.', 'topic.', 'comp.', 'tag.'))]
            assert not raw, f'untranslated keys on {r} ({lang}): {raw[:5]}'
    pg.screenshot(path='/tmp/assess.png', full_page=True)
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
